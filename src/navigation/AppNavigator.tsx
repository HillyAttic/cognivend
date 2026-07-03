import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import RetailerNavigator from './RetailerNavigator';
import DistributorNavigator from './DistributorNavigator';

export default function AppNavigator() {
  const user = useSelector((state: RootState) => state.auth.user);

  if (!user) return null;

  const isRetailer = user.role === 'retailer';

  return isRetailer ? <RetailerNavigator /> : <DistributorNavigator />;
}
