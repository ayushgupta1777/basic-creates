// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDe5KBc1KOaUS2uNXNJmHHbctDFsvNtdbI",
  authDomain: "disk-pointer.firebaseapp.com",
  projectId: "disk-pointer",
  storageBucket: "disk-pointer.firebasestorage.app",
  messagingSenderId: "725339654978",
  appId: "1:725339654978:web:52f3e0159f06bda0fcd6db",
  measurementId: "G-2060X30NCM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const taskRef = collection(db, "tasks");   

// ➕ CREATE
window.addTask = async function () {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();
  if (!title) return;

  await addDoc(taskRef, { title });
  input.value = "";
};

// 👀 READ (Realtime)
onSnapshot(taskRef, (snapshot) => {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  snapshot.forEach((docItem) => {
    const id = docItem.id;
    const data = docItem.data();

    list.innerHTML += `
      <li class="task">
        <span>${data.title}</span>
        <div>
          <button class="edit" onclick="editTask('${id}', '${data.title}')">Edit</button>
          <button class="delete" onclick="deleteTask('${id}')">Delete</button>
        </div>
      </li>
    `;
  });
});

// ✏️ UPDATE
window.editTask = async function (id, oldTitle) {
  const newTitle = prompt("Edit task:", oldTitle);
  if (!newTitle || newTitle.trim() === "") return;

  await updateDoc(doc(db, "tasks", id), {
    title: newTitle.trim()
  });
};

// ❌ DELETE
window.deleteTask = async function (id) {
  await deleteDoc(doc(db, "tasks", id));
};




// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// const firebaseConfig = {
//   apiKey: "AIzaSyAL4d8vVa6rJowYopUidGSuPAg7YTFlZto",
//   authDomain: "crud-app-assignment.firebaseapp.com",
//   projectId: "crud-app-assignment",
//   storageBucket: "crud-app-assignment.firebasestorage.app",
//   messagingSenderId: "525577136352",
//   appId: "1:525577136352:web:d6a1acbe1da00a74714885"
// };

// console.log("🔥 App starting");

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// console.log("✅ Firebase initialized");

// async function testWrite() {
//   console.log("✍️ Writing to Firestore...");
//   await addDoc(collection(db, "test"), {
//     message: "Firestore write success"
//   });
//   console.log("🎉 Write completed");
// }

// testWrite();


// // 🔹 Import Firebase
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
// import {
//   getFirestore,
//   collection,
//   addDoc,
//   onSnapshot,
//   deleteDoc,
//   doc
// } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// // 🔹 YOUR Firebase config (paste from console)
// const firebaseConfig = {
//     apiKey: "AIzaSyAL4d8vVa6rJowYopUidGSuPAg7YTFlZto",
//     authDomain: "crud-app-assignment.firebaseapp.com",
//     projectId: "crud-app-assignment",
//     storageBucket: "crud-app-assignment.firebasestorage.app",
//     messagingSenderId: "525577136352",
//     appId: "1:525577136352:web:d6a1acbe1da00a74714885",
//     measurementId: "G-PCF30Z7SHN"
// };


// // 🔹 Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // 🔹 Connect Firestore
// const db = getFirestore(app);

// // 🔹 Reference to collection
// const taskRef = collection(db, "tasks");

// // 🔹 CREATE
// window.addTask = async function () {
//   const input = document.getElementById("taskInput");
//   const task = input.value;

//   if (task === "") return;

//   await addDoc(taskRef, {
//     title: task
//   });

//   input.value = "";
// };

// // 🔹 READ (REAL-TIME)
// onSnapshot(taskRef, (snapshot) => {
//   const list = document.getElementById("taskList");
//   list.innerHTML = "";

//   snapshot.forEach((docItem) => {
//     list.innerHTML += `
//       <li>
//         ${docItem.data().title}
//         <button onclick="deleteTask('${docItem.id}')">❌</button>
//       </li>
//     `;
//   });
// });

// // 🔹 DELETE
// window.deleteTask = async function (id) {
//   await deleteDoc(doc(db, "tasks", id));
// };
