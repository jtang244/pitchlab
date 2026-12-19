@echo off
cd /d "%~dp0"
python studio.py --open
if errorlevel 1 pause