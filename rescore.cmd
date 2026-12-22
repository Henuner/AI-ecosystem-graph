@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
    echo 请先在项目根目录运行 setup.ps1。
    pause
    exit /b 1
)
if "%~1"=="" (
    echo 请将复核页面导出的 review140.json 拖到 rescore.cmd 上。
    pause
    exit /b 1
)
".venv\Scripts\python.exe" -X utf8 -m backend.aieco.ablation score --review "%~f1"
if errorlevel 1 (
    echo 重算未完成，请检查文件和上述提示。
    pause
    exit /b 1
)
echo 复核结果已保存为 data\ablation\reviewed.csv 和 reviewed.json。请刷新研究页面。
pause
