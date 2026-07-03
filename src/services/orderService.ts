import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';
import { firestore } from '../config/firebase';
import { Order, OrderItem } from '../store/slices/orderSlice';

class OrderService {
  async createOrder(userId: string, items: OrderItem[], totalAmount: number): Promise<Order> {
    try {
      const orderData = {
        userId,
        items,
        totalAmount,
        status: 'pending',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        orderNumber: `ORD-${Date.now()}`,
      };

      const docRef = await addDoc(collection(firestore, 'orders'), orderData);

      return {
        id: docRef.id,
        ...orderData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    try {
      const q = query(collection(firestore, 'orders'), where('userId', '==', userId));
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        } as Order;
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
      return [];
    }
  }

  async updateOrderStatus(orderId: string, status: string): Promise<void> {
    try {
      await updateDoc(doc(firestore, 'orders', orderId), {
        status,
        updatedAt: Timestamp.now(),
      });
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  }

  async getAllOrders(): Promise<Order[]> {
    try {
      const q = query(collection(firestore, 'orders'));
      const querySnapshot = await getDocs(q);

      return querySnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        } as Order;
      });
    } catch (error) {
      console.error('Error fetching all orders:', error);
      return [];
    }
  }
}

export default new OrderService();
