@echo off
chcp 65001 >nul
cd /d "%~dp0"
node "scripts\release.mjs" %*
if errorlevel 1 (
  echo.
  echo 发版脚本执行失败或已取消，请查看上方信息。
) else (
  echo.
  echo 发版脚本已结束。
)
pause
