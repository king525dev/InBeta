import {
     doc,
     runTransaction,
} from "firebase/firestore";
import db from './firebase.ts';

const counterDocRef = doc(db, "metadata", "IdCounter");

export const generateID = async (): Promise<number> => {

     try {
          // runTransaction() automatically retries if there's a conflict
          const newId = await runTransaction(db, async (transaction) => {

               // 1. Get the current counter document
               const counterDoc = await transaction.get(counterDocRef);

               let currentCount = 0;

               if (!counterDoc.exists()) {
                    // If the document doesn't exist, we'll create it.
                    // The first ID will be 1.
                    console.log("Counter document not found, will create one.");
                    currentCount = 0;
               } else {
                    // Get the current count for our specific counter
                    currentCount = counterDoc.data()["articleCount"] || 0;
               }

               // 2. Calculate the new count
               const newCount = currentCount + 1;

               // 3. Update the counter document in the transaction
               // This merges with existing data, so other counters aren't lost
               transaction.set(counterDocRef, {
                    ["articleCount"]: newCount
               }, { merge: true });

               // 4. Return the new ID
               return newCount;
          });

          return newId;

     } catch (error) {
          console.error("Error in getNextSequentialId transaction:", error);
          throw new Error("Failed to generate a new ID. Please try again.");
     }
};