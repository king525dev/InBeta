import {
     doc,
     setDoc,
     collection,
     getDocs,
     getDoc,
     serverTimestamp
} from "firebase/firestore";
import db from './firebase.ts';
import type Article from '../interfaces/Article';


const readData = async (): Promise<any[]> => {
     const out: any[] = []
     const collectionRef = collection(db, "articles");
     const docsSnap = await getDocs(collectionRef);
     docsSnap.forEach((doc) => {
          out.push(doc.data())
     });

     return out;
}

const uploadData = async (values: Article) => {
     try {
          await setDoc(doc(db, "articles", values.id), values);
          alert("Articles Successfully Created");
     } catch (e) {
          console.error("Error adding document: ", e);
     }
}

const readDoc = async (id: string) => {
     
     const docRef = doc(db, "articles", id);
     const docSnap = await getDoc(docRef);

     if (docSnap.exists()) {
          return docSnap.data();
     } else {
          console.error("Error Fetching Article");
     }
}


export default { readData, uploadData, readDoc, serverTimestamp }