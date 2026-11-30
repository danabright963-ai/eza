import {
  Baby,
  Car,
  Droplets,
  Dumbbell,
  Laptop,
  Package,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sofa,
  type LucideProps,
} from 'lucide-react';
import type { CategoryIconName } from '../../types';

interface CategoryIconProps extends LucideProps {
  name: CategoryIconName;
}

export function CategoryIcon({ name, ...props }: CategoryIconProps) {
  switch (name) {
    case 'Shirt':
      return <Shirt {...props} />;
    case 'Smartphone':
      return <Smartphone {...props} />;
    case 'Laptop':
      return <Laptop {...props} />;
    case 'Sofa':
      return <Sofa {...props} />;
    case 'Droplets':
      return <Droplets {...props} />;
    case 'ShoppingBasket':
      return <ShoppingBasket {...props} />;
    case 'Baby':
      return <Baby {...props} />;
    case 'Dumbbell':
      return <Dumbbell {...props} />;
    case 'Car':
      return <Car {...props} />;
    case 'Package':
      return <Package {...props} />;
  }
}
