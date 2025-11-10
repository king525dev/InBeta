function getCurrentDateISO(): string {
     const today = new Date();

     const year = today.getFullYear();
     const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
     const day = String(today.getDate()).padStart(2, "0");

     return `${year}-${month}-${day}`;
}

function formatFullDate(dateString: string): string {
     // Parse the input date string
     let date = new Date(dateString);

     // Check if the date is valid
     if (isNaN(date.getTime())) {
          date = new Date(getCurrentDateISO());
     }

     // Format the date to "24 October 2025"
     const formattedDate = date.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
     });

     return formattedDate;
}

// Example usage:
console.log(formatFullDate("2025-10-24")); // Output: "24 October 2025"
