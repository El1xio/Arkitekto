using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace ArkitektoLauncher
{
    internal static class Program
    {
        private static readonly Dictionary<string, byte[]> Assets = new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase);
        private static TcpListener _listener;
        private static volatile bool _running = true;

        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            try
            {
                LoadEmbeddedAssets();
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Impossible de charger les ressources d'Arkitekto.\n\n" + ex.Message,
                    "Arkitekto — Erreur",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            int port;
            try
            {
                _listener = new TcpListener(IPAddress.Loopback, 0);
                _listener.Start();
                port = ((IPEndPoint)_listener.LocalEndpoint).Port;
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Impossible de démarrer le serveur local d'Arkitekto.\n\n" + ex.Message,
                    "Arkitekto — Erreur",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            Thread serverThread = new Thread(AcceptLoop)
            {
                IsBackground = true
            };
            serverThread.Start();

            string url = "http://127.0.0.1:" + port + "/";
            string browserExe = FindChromiumBrowser();

            if (browserExe != null)
            {
                string profileDir = Path.Combine(Path.GetTempPath(), "ArkitektoAppProfile");
                try
                {
                    Directory.CreateDirectory(profileDir);
                }
                catch
                {
                    // Ignore profile dir creation errors
                }

                string args =
                    "--app=" + url +
                    " --window-size=1440,900" +
                    " --no-first-run" +
                    " --disable-features=Translate" +
                    " --user-data-dir=\"" + profileDir + "\"";

                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = browserExe,
                    Arguments = args,
                    UseShellExecute = false
                };

                try
                {
                    using (Process proc = Process.Start(psi))
                    {
                        if (proc != null)
                        {
                            proc.WaitForExit();
                        }
                    }
                }
                catch
                {
                    RunTrayFallback(url);
                }
            }
            else
            {
                RunTrayFallback(url);
            }

            Shutdown();
        }

        private static void RunTrayFallback(string url)
        {
            try
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            catch
            {
                // Ignore browser open failure
            }

            using (NotifyIcon tray = new NotifyIcon())
            {
                tray.Icon = SystemIcons.Application;
                tray.Text = "Arkitekto — Frise Chronologique Architecturale";
                tray.Visible = true;

                ContextMenu menu = new ContextMenu();
                menu.MenuItems.Add("Ouvrir Arkitekto", (s, e) =>
                {
                    try
                    {
                        Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
                    }
                    catch { }
                });
                menu.MenuItems.Add("-");
                menu.MenuItems.Add("Quitter", (s, e) => Application.Exit());

                tray.ContextMenu = menu;
                tray.DoubleClick += (s, e) =>
                {
                    try
                    {
                        Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
                    }
                    catch { }
                };

                Application.Run();
                tray.Visible = false;
            }
        }

        private static string FindChromiumBrowser()
        {
            string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
            string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);

            string[] candidates =
            {
                Path.Combine(pf86, @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(pf, @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(pf, @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(pf86, @"Google\Chrome\Application\chrome.exe")
            };

            foreach (string path in candidates)
            {
                if (!string.IsNullOrEmpty(path) && File.Exists(path))
                {
                    return path;
                }
            }

            return null;
        }

        private static void LoadEmbeddedAssets()
        {
            Assembly asm = Assembly.GetExecutingAssembly();
            using (Stream stream = asm.GetManifestResourceStream("dist.zip"))
            {
                if (stream == null)
                {
                    throw new InvalidOperationException("Ressource embarquée 'dist.zip' introuvable.");
                }

                using (ZipArchive archive = new ZipArchive(stream, ZipArchiveMode.Read))
                {
                    foreach (ZipArchiveEntry entry in archive.Entries)
                    {
                        if (string.IsNullOrEmpty(entry.Name))
                        {
                            continue;
                        }

                        string key = entry.FullName.Replace('\\', '/').TrimStart('/');
                        if (key.StartsWith("dist/", StringComparison.OrdinalIgnoreCase))
                        {
                            key = key.Substring(5);
                        }
                        key = key.ToLowerInvariant();

                        using (Stream entryStream = entry.Open())
                        using (MemoryStream ms = new MemoryStream())
                        {
                            entryStream.CopyTo(ms);
                            Assets[key] = ms.ToArray();
                        }
                    }
                }
            }
        }

        private static void AcceptLoop()
        {
            while (_running)
            {
                try
                {
                    TcpClient client = _listener.AcceptTcpClient();
                    ThreadPool.QueueUserWorkItem(HandleClient, client);
                }
                catch (SocketException)
                {
                    break;
                }
                catch (ObjectDisposedException)
                {
                    break;
                }
                catch
                {
                    if (!_running) break;
                }
            }
        }

        private static void HandleClient(object state)
        {
            using (TcpClient client = (TcpClient)state)
            {
                try
                {
                    client.ReceiveTimeout = 5000;
                    client.SendTimeout = 10000;

                    using (NetworkStream stream = client.GetStream())
                    using (StreamReader reader = new StreamReader(stream, Encoding.ASCII, false, 4096, true))
                    {
                        string requestLine = reader.ReadLine();
                        if (string.IsNullOrEmpty(requestLine)) return;

                        // Drain remaining headers
                        string line;
                        while (!string.IsNullOrEmpty(line = reader.ReadLine())) { }

                        string[] parts = requestLine.Split(' ');
                        if (parts.Length < 2) return;

                        string method = parts[0].ToUpperInvariant();
                        string rawPath = parts[1];

                        int qIdx = rawPath.IndexOf('?');
                        if (qIdx >= 0) rawPath = rawPath.Substring(0, qIdx);

                        string relPath = Uri.UnescapeDataString(rawPath).Replace('\\', '/').TrimStart('/');
                        if (string.IsNullOrEmpty(relPath)) relPath = "index.html";
                        string key = relPath.ToLowerInvariant();

                        byte[] content;
                        string responseKey = key;
                        if (!Assets.TryGetValue(key, out content))
                        {
                            if (!Path.HasExtension(relPath) && Assets.TryGetValue("index.html", out content))
                            {
                                responseKey = "index.html";
                            }
                            else
                            {
                                byte[] notFound = Encoding.UTF8.GetBytes("404 Not Found");
                                string header404 =
                                    "HTTP/1.1 404 Not Found\r\n" +
                                    "Content-Type: text/plain; charset=utf-8\r\n" +
                                    "Content-Length: " + notFound.Length + "\r\n" +
                                    "Connection: close\r\n\r\n";
                                byte[] hBytes404 = Encoding.ASCII.GetBytes(header404);
                                stream.Write(hBytes404, 0, hBytes404.Length);
                                if (method != "HEAD")
                                {
                                    stream.Write(notFound, 0, notFound.Length);
                                }
                                return;
                            }
                        }

                        string contentType = GetContentType(responseKey);
                        string header =
                            "HTTP/1.1 200 OK\r\n" +
                            "Content-Type: " + contentType + "\r\n" +
                            "Content-Length: " + content.Length + "\r\n" +
                            "Cache-Control: public, max-age=3600\r\n" +
                            "Connection: close\r\n\r\n";
                        byte[] headerBytes = Encoding.ASCII.GetBytes(header);
                        stream.Write(headerBytes, 0, headerBytes.Length);
                        if (method != "HEAD")
                        {
                            stream.Write(content, 0, content.Length);
                        }
                    }
                }
                catch
                {
                    // Ignore client disconnect errors
                }
            }
        }

        private static string GetContentType(string path)
        {
            string ext = Path.GetExtension(path).ToLowerInvariant();
            switch (ext)
            {
                case ".html": return "text/html; charset=utf-8";
                case ".js":
                case ".mjs": return "application/javascript; charset=utf-8";
                case ".css": return "text/css; charset=utf-8";
                case ".jpg":
                case ".jpeg": return "image/jpeg";
                case ".png": return "image/png";
                case ".svg": return "image/svg+xml";
                case ".ico": return "image/x-icon";
                case ".json": return "application/json; charset=utf-8";
                case ".woff2": return "font/woff2";
                case ".woff": return "font/woff";
                default: return "application/octet-stream";
            }
        }

        private static void Shutdown()
        {
            _running = false;
            try
            {
                if (_listener != null) _listener.Stop();
            }
            catch
            {
                // Ignore shutdown errors
            }
        }
    }
}
