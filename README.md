The Navbar and Footer components have been successfully created and integrated into your application. However, I encountered an issue with installing the necessary dependencies using `npm install` due to a security policy on your system.

Here is a summary of the changes I've made:

*   **`components/Navbar.tsx`**: A new Navbar component has been created with the specified design and navigation links.
*   **`components/Footer.tsx`**: A new Footer component has been created with the specified design and contact information.
*   **`app/layout.tsx`**: The main layout has been updated to include the Navbar and Footer.
*   **`app/globals.css`**: A new CSS class (`text-dark-blue`) has been added for the Navbar links.

You can now try to resolve the `npm install` issue on your end. Here are a few suggestions:

1.  **Run PowerShell as Administrator**: Right-click on the PowerShell icon and select "Run as Administrator". Then, navigate to the project directory and try running `npm install` again.
2.  **Set Execution Policy**: If running as an administrator doesn't work, you can try setting the execution policy by running the following command in an elevated PowerShell window:
    `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`
3.  **Use a different terminal**: You can try using a different terminal, such as the Command Prompt (cmd.exe) or Git Bash, to run `npm install`.

Once you have successfully installed the dependencies, you should be able to run the application and see the new Navbar and Footer.
