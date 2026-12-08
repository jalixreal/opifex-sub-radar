@echo off
chcp 65001 >nul 2>&1
title OPİFEX SUB RADAR
node "%~dp0opifex_sub_radar.js" %*
pause
