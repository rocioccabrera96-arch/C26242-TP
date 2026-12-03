import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import "./ProductFormContainer.css";
import Swal from "sweetalert2";

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        if (data) {
          setProduct({
            name: data.name || "",
            price: data.price || "",
            category: data.category || "",
            description: data.description || "",
            image: data.image || "",
          });
        }
      } catch (error) {
        setErrors({ general: error.message });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0] || null;
    setFile(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const newErrors = validateProduct({ ...product, file });
    if (isEditing && !file && product.image) {
      delete newErrors.file;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      let imageUrl = product.image;
      if (file) {
        imageUrl = await uploadImage(file);
      }

      const productData = {
        name: product.name,
        price: Number(product.price),
        category: product.category,
        description: product.description,
        image: imageUrl,
      };

      if (isEditing) {
        await updateProduct(id, productData);
        await Swal.fire({
          title: "¡Michi actualizado! 🐾",
          text: "Los cambios se guardaron correctamente.",
          icon: "success",
          timer: 1600,
          showConfirmButton: false,
          background: "#fbf4ec",
          color: "#3e2723",
        });
        navigate("/admin/dashboard", { replace: true });
      } else {
        const newId = await createProduct(productData);
        setProduct({
          name: "",
          price: "",
          category: "",
          description: "",
          image: "",
        });
        setFile(null);
        navigate(`/admin/products/success/${newId}`, { replace: true });
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      isEditing={isEditing}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
    />
  );
};