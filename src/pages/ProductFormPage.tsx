import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { ArrowLeftIcon, PlusIcon, PencilSquareIcon } from "@heroicons/react/24/outline";
import type { Category, Product, NewProductInput } from "my-types";
import { createProduct, updateProduct } from "../api/productapi";

const inputClass =
    " w-full mt-1 w-40 rounded-md border border-gray-300 bg-white px-2 py-2 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20";

const labelClass = "block text-xs font-medium text-gray-600 mb-1 px-2 py-2";

const emptyForm: NewProductInput = {
    title: "",
    description: "",
    price: 0,
    discountPercentage:0,
    rating: 0,
    stock: 0,
};

const ProductFormPage:React.FC = () => {

    const { id } = useParams<{ id: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const [form, setForm] = useState<NewProductInput>(emptyForm);


    const isEditing = id !== undefined;

    useEffect(() => {

      if (isEditing && location.state?.product) {
        const product = location.state.product as Product;
        setForm({
            title: product.title,
            description: product.description,
            price: product.price,
            discountPercentage: product.discountPercentage,
            rating: product.rating,
            stock: product.stock,
        });
      }
    }, []);

    const handleChange = (field: keyof NewProductInput, value: string | number) => {
        setForm((prev) => ({ ...prev, [field]: value })); //[field] reemplaza el nombre del atributo 
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        if (isEditing) {
            updateProduct(Number(id), form).then(() => navigate("/products"));
        } else {
            createProduct(form).then(() => navigate("/products"));
        }
    };


    return(
        <div className="p-4">
            <form onSubmit={handleSubmit}>
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                {/* Header */}
                <div className="border-b border-blue-200 bg-blue-50 px-4 py-3 flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => navigate("/products")}
                        className="text-blue-700 hover:text-blue-900"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                    </button>
                    {isEditing
                        ? <PencilSquareIcon className="h-4 w-4 text-blue-700" />
                        : <PlusIcon className="h-4 w-4 text-blue-700" />
                    }
                    <p className="text-sm font-semibold text-blue-900">
                    {isEditing ? "Edit Product" : "New Product"}
                    </p>
              </div>
                {/* Form body */}
                <div>
                    <label className={labelClass}>Title</label>
                    <input
                        type="text"
                        required
                        className={inputClass}
                        placeholder="Product title"
                        value={form.title}
                        onChange={(e) => handleChange("title", e.target.value)}
                    />
                </div>
                <div>
                    <label className={labelClass}>Description</label>
                    <input
                        type="text"
                        required
                        className={inputClass}
                        placeholder="Product description"
                        value={form.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                    />
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                {/* Price */}
                    <div>
                        <label className={labelClass}>Price</label>
                        <input
                            type="number"
                            required
                            className={inputClass}
                            placeholder="Product Price"
                            min={0}
                            step="0.01"
                            value={form.price || ""}
                            onChange={(e) => handleChange("price", parseFloat(e.target.value) || 0)}
                        />
                    </div>
                {/* Stock */}
                    <div>
                        <label className={labelClass}>Stock</label>
                        <input
                            type="number"
                            required
                            className={inputClass}
                            placeholder="Product Stock"
                            min={0}
                            step="0.01"
                            value={form.stock || ""}
                            onChange={(e) => handleChange("stock", parseFloat(e.target.value) || 0)}
                        />
                    </div>
                {/* Discount */}
                    <div>
                        <label className={labelClass}>Discount Percentage</label>
                        <input
                            type="number"
                            required
                            className={inputClass}
                            placeholder="Product Discount Percentage"
                            min={0}
                            step="0.01"
                            value={form.discountPercentage || ""}
                            onChange={(e) => handleChange("discountPercentage", parseFloat(e.target.value) || 0)}
                        />
                    </div>
                {/* Rating */}
                <div>
                        <label className={labelClass}>Rating</label>
                        <input
                            type="number"
                            required
                            className={inputClass}
                            placeholder="Product Rating"
                            min={0}
                            step="0.01"
                            value={form.rating || ""}
                            onChange={(e) => handleChange("rating", parseFloat(e.target.value) || 0)}
                        />
                    </div>
                {/*<div className="col-span-2">
                 Category  no hay porque no la estoy aplicando aqui
                    <select
          required
          value={form.categoryId || ""}
          onChange={(e) => handleChange("categoryId", parseInt(e.target.value) || 0)}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
                
          </div>*/}
        </div>
                {/* Footer */}
                <div className="flex justify-end gap-2 border-t border-gray-200 px-6 py-4">
                    <button 
                        type="button" onClick={() => navigate("/products")}
                        className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
                        >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                        >
                        {isEditing
                            ? <><PencilSquareIcon className="h-4 w-4" /> Save Changes</>
                            : <><PlusIcon className="h-4 w-4" /> Save Product</>
                        }
                    </button>
                </div>
              </div>
            </form>
          </div>
    )
}

export default ProductFormPage;