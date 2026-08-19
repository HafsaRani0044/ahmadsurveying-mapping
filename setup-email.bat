@echo off
setlocal EnableDelayedExpansion

echo ===================================
echo Ahmad Surveying Email Setup Helper
echo ===================================
echo.

echo This script will help you configure EmailJS for direct email sending.
echo You'll need to have your EmailJS credentials ready.
echo.

echo Please enter your EmailJS credentials:
echo.

set /p service_id="Service ID (e.g., service_abc123): "
set /p template_id="Template ID (e.g., template_xyz789): "
set /p public_key="Public Key (e.g., user_abc123xyz): "

echo.
echo You entered:
echo Service ID: %service_id%
echo Template ID: %template_id%
echo Public Key: %public_key%
echo.

set /p confirm="Is this correct? (y/N): "

if /I "%confirm%"=="y" (
    echo.
    echo Updating configuration in src/services/emailService.js...
    
    REM Create backup
    copy "src\services\emailService.js" "src\services\emailService.js.backup" >nul
    
    REM Update the file using PowerShell
    powershell -Command "(Get-Content 'src\services\emailService.js') -replace \"SERVICE_ID: 'service_ahmad_survey'\", \"SERVICE_ID: '%service_id%'\" -replace \"TEMPLATE_ID: 'template_contact_form'\", \"TEMPLATE_ID: '%template_id%'\" -replace \"PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY'\", \"PUBLIC_KEY: '%public_key%'\" | Set-Content 'src\services\emailService.js'"
    
    echo ✅ Configuration updated successfully!
    echo.
    echo 🎉 Setup complete!
    echo.
    echo Next steps:
    echo 1. Save all files
    echo 2. Restart your development server: npm run dev
    echo 3. Test the contact form on your website
    echo 4. Check Ahmad's Gmail inbox for the test email
    echo.
    echo If you encounter issues, check COMPLETE_EMAIL_SETUP.md for troubleshooting.
) else (
    echo Setup cancelled. Run this script again when ready.
)

echo.
pause
