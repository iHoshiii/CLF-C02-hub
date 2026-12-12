using System.Diagnostics;

namespace AwsReview.Api.Extensions;

// Runs the Vite frontend dev server alongside the ASP.NET Core API in Development.
public sealed class ViteDevServerService(
    IHostEnvironment environment,
    ILogger<ViteDevServerService> logger) : IHostedService, IDisposable
{
    private Process? _viteProcess;

    public Task StartAsync(CancellationToken cancellationToken)
    {
        var clientDir = ResolveClientDirectory(environment.ContentRootPath);
        if (clientDir is null)
        {
            logger.LogWarning("Vite dev server skipped: client directory not found.");
            return Task.CompletedTask;
        }

        var startInfo = new ProcessStartInfo
        {
            FileName = OperatingSystem.IsWindows() ? "cmd.exe" : "npm",
            Arguments = OperatingSystem.IsWindows() ? "/c npm run dev" : "run dev",
            WorkingDirectory = clientDir,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true
        };

        _viteProcess = new Process { StartInfo = startInfo, EnableRaisingEvents = true };
        _viteProcess.OutputDataReceived += (_, e) => LogLine(e.Data, isError: false);
        _viteProcess.ErrorDataReceived += (_, e) => LogLine(e.Data, isError: true);

        _viteProcess.Start();
        _viteProcess.BeginOutputReadLine();
        _viteProcess.BeginErrorReadLine();
        logger.LogInformation("Started Vite dev server from {ClientDir}.", clientDir);

        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken cancellationToken)
    {
        StopProcess();
        return Task.CompletedTask;
    }

    public void Dispose() => StopProcess();

    private void StopProcess()
    {
        if (_viteProcess is null)
        {
            return;
        }

        try
        {
            if (!_viteProcess.HasExited)
            {
                _viteProcess.Kill(entireProcessTree: true);
            }
        }
        catch (InvalidOperationException)
        {
        }
        finally
        {
            _viteProcess.Dispose();
            _viteProcess = null;
        }
    }

    private void LogLine(string? line, bool isError)
    {
        if (string.IsNullOrWhiteSpace(line))
        {
            return;
        }

        if (isError)
        {
            logger.LogWarning("[vite] {Message}", line);
            return;
        }

        logger.LogInformation("[vite] {Message}", line);
    }

    private static string? ResolveClientDirectory(string contentRoot)
    {
        string[] candidates =
        [
            Path.GetFullPath(Path.Combine(contentRoot, "..", "..", "client")),
            Path.GetFullPath(Path.Combine(contentRoot, "client"))
        ];

        return candidates.FirstOrDefault(dir => File.Exists(Path.Combine(dir, "package.json")));
    }
}
