@echo off
echo Iniciando movimentacao de arquivos...
echo.

:: Mover arquivos com status done
echo Movendo AI-DOC-ARQUITETO--TASK-20251230-kernel-institucional.md
move "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-DOC-ARQUITETO--TASK-20251230-kernel-institucional.md" "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\77--done\kernel-institucional.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Movendo AI-SASUKE--TASK-20260102-077-apikey-show-nonexistent-fix.md
move "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SASUKE--TASK-20260102-077-apikey-show-nonexistent-fix.md" "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\77--done\apikey-show-nonexistent-fix.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Movendo AI-SASUKE--TASK-20260102-079-appointment-integration-sync-requires-auth.md
move "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SASUKE--TASK-20260102-079-appointment-integration-sync-requires-auth.md" "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\77--done\appointment-integration-sync-requires-auth.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Movendo AI-SASUKE--TASK-20260102-081-appointment-integration-sync-returns-server.md
move "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SASUKE--TASK-20260102-081-appointment-integration-sync-returns-server.md" "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\77--done\appointment-integration-sync-returns-server.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Movendo AI-SASUKE--TASK-20260102-083-auth-controller-expanded-foreign-key-violation.md
move "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SASUKE--TASK-20260102-083-auth-controller-expanded-foreign-key-violation.md" "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\77--done\auth-controller-expanded-foreign-key-violation.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Tentando deletar arquivos vazios...
del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AE--AI-LUMINA--TASK-20251230-done-archival-dashboard.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AE--AI-LUMINA--TASK-20251230-tasks-lint-sync.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-HINATA--TASK-20251229-004432-051-ests-nit-ervices-ervice-ategory-ervice-est-ge.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-HOKAGE--TASK-20251229-004432-148-ests-eature-pi-otification-etting-ync-est-sync-returns-serv.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-OrionZen--TASK-20251229-ai-instructions-sync.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SAKURA--TASK-20251229-004432-072-ests-eature-pi-pi-ey-ontroller-est-sync-excludes-provided-i.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SAKURA--TASK-20251229-004432-074-ests-eature-pi-pi-ey-ontroller-est-sync-includes-deleted-ke.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

del "c:\Users\Junio\Documents\sistema-clinica-new\.ai-doc\tasks\33--in-dev\AI-SASUKE--TASK-20251228-12-correcao--phpunit--TransactionRequestTest.md"
if %errorlevel% equ 0 echo Sucesso! else echo Falha: %errorlevel%

echo.
echo Operacoes concluidas!
pause
