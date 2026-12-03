import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productsRef = collection(db, "products");
const ordersRef = collection(db, "orders");

export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const getProductById = async (id) => {
  const productRef = doc(productsRef, id);
  const snapshot = await getDoc(productRef);
  if (snapshot.exists()) {
    return { id: snapshot.id, ...snapshot.data() };
  }
  return null;
};

export const getByCategory = async (category) => {
  const snapshot = await getDocs(productsRef);
  const allProducts = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  if (!category) return allProducts;

  return allProducts.filter(
    (item) =>
      item.category &&
      item.category.trim().toLowerCase() === category.trim().toLowerCase()
  );
};

export const createProduct = async (productData) => {
  const docRef = await addDoc(productsRef, productData);
  return docRef.id;
};

export const updateProduct = async (id, productData) => {
  const productRef = doc(productsRef, id);
  await updateDoc(productRef, productData);
};

export const deleteProduct = async (id) => {
  const productRef = doc(productsRef, id);
  await deleteDoc(productRef);
};

export const createOrder = async (orderData) => {
  const docRef = await addDoc(ordersRef, orderData);
  return docRef.id;
};

export const getOrders = async () => {
  const snapshot = await getDocs(ordersRef);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};