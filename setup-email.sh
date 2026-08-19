#!/bin/bash

# Email Setup Helper Script for Ahmad Surveying Website
# This script helps you quickly configure EmailJS credentials

echo "==================================="
echo "Ahmad Surveying Email Setup Helper"
echo "==================================="
echo ""

echo "This script will help you configure EmailJS for direct email sending."
echo "You'll need to have your EmailJS credentials ready."
echo ""

# Function to update the email service file
update_config() {
    local service_id="$1"
    local template_id="$2"
    local public_key="$3"
    
    echo "Updating configuration in src/services/emailService.js..."
    
    # Create a temporary file with the new configuration
    sed -e "s/SERVICE_ID: 'service_ahmad_survey'/SERVICE_ID: '$service_id'/g" \
        -e "s/TEMPLATE_ID: 'template_contact_form'/TEMPLATE_ID: '$template_id'/g" \
        -e "s/PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY'/PUBLIC_KEY: '$public_key'/g" \
        src/services/emailService.js > src/services/emailService.js.tmp
    
    mv src/services/emailService.js.tmp src/services/emailService.js
    
    echo "✅ Configuration updated successfully!"
}

# Get user input
echo "Please enter your EmailJS credentials:"
echo ""

read -p "Service ID (e.g., service_abc123): " service_id
read -p "Template ID (e.g., template_xyz789): " template_id
read -p "Public Key (e.g., user_abc123xyz): " public_key

echo ""
echo "You entered:"
echo "Service ID: $service_id"
echo "Template ID: $template_id"
echo "Public Key: $public_key"
echo ""

read -p "Is this correct? (y/N): " confirm

if [[ $confirm =~ ^[Yy]$ ]]; then
    update_config "$service_id" "$template_id" "$public_key"
    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "Next steps:"
    echo "1. Save this file"
    echo "2. Restart your development server: npm run dev"
    echo "3. Test the contact form on your website"
    echo "4. Check Ahmad's Gmail inbox for the test email"
    echo ""
    echo "If you encounter issues, check COMPLETE_EMAIL_SETUP.md for troubleshooting."
else
    echo "Setup cancelled. Run this script again when ready."
    exit 1
fi
