import { collection, query, where, getDocs, getDoc, doc, QueryConstraint } from 'firebase/firestore';
import { firestore } from '../config/firebase';
import { Product } from '../store/slices/productSlice';

class ProductService {
  async getProducts(category?: string): Promise<Product[]> {
    try {
      const productsRef = collection(firestore, 'products');
      let constraints: QueryConstraint[] = [];

      if (category && category !== 'all') {
        constraints.push(where('category', '==', category));
      }

      const q = query(productsRef, ...constraints);
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Product[];
    } catch (error) {
      console.error('Error fetching products:', error);
      return getMockProducts(category);
    }
  }

  async getProductById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(firestore, 'products', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data(),
        } as Product;
      }
      return null;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  }

  async searchProducts(query: string): Promise<Product[]> {
    try {
      // Firestore doesn't have full-text search, so we fetch and filter
      const allProducts = await this.getProducts();
      return allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.sku.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  }
}

function getMockProducts(category?: string): Product[] {
  const allProducts: Product[] = [
    {
      id: '1',
      sku: 'CV-10029',
      name: 'Alpha Soda 500ml',
      description: 'Refreshing carbonated beverage',
      category: 'beverage',
      price: 1.45,
      image: 'https://via.placeholder.com/200?text=Alpha+Soda',
      stock: 500,
      unit: 'pack',
    },
    {
      id: '2',
      sku: 'PH-99211',
      name: 'MediWipe Antiseptic 80pk',
      description: 'Antibacterial wipes for cleaning',
      category: 'pharma',
      price: 12.9,
      image: 'https://via.placeholder.com/200?text=MediWipe',
      stock: 200,
      unit: 'pack',
    },
    {
      id: '3',
      sku: 'FD-44321',
      name: 'ProBar Granola 24ct',
      description: 'Nutritious granola bars',
      category: 'food',
      price: 28.5,
      image: 'https://via.placeholder.com/200?text=ProBar',
      stock: 150,
      unit: 'case',
    },
    {
      id: '4',
      sku: 'PC-11003',
      name: 'HydraSan Gel 1L',
      description: 'Hand sanitizer gel',
      category: 'personal-care',
      price: 8.25,
      image: 'https://via.placeholder.com/200?text=HydraSan',
      stock: 300,
      unit: 'bottle',
    },
    {
      id: '5',
      sku: 'BV-88390',
      name: 'Sparkle Mist Water 330ml',
      description: 'Sparkling mineral water',
      category: 'beverage',
      price: 1.1,
      image: 'https://via.placeholder.com/200?text=Sparkle',
      stock: 800,
      unit: 'pack',
    },
    {
      id: '6',
      sku: 'PH-77122',
      name: 'VitaComplex Daily 100ct',
      description: 'Multivitamin tablets',
      category: 'pharma',
      price: 18.99,
      image: 'https://via.placeholder.com/200?text=VitaComplex',
      stock: 120,
      unit: 'bottle',
    },
    {
      id: '7',
      sku: 'FD-33019',
      name: 'Artisan Coffee Beans 1kg',
      description: 'Premium roasted coffee beans',
      category: 'food',
      price: 22.0,
      image: 'https://via.placeholder.com/200?text=Coffee',
      stock: 250,
      unit: 'kg',
    },
    {
      id: '8',
      sku: 'PC-44552',
      name: 'Dermacare Lotion 500ml',
      description: 'Moisturizing body lotion',
      category: 'personal-care',
      price: 9.4,
      image: 'https://via.placeholder.com/200?text=Dermacare',
      stock: 180,
      unit: 'bottle',
    },
  ];

  if (category && category !== 'all') {
    return allProducts.filter((p) => p.category === category);
  }
  return allProducts;
}

export default new ProductService();
