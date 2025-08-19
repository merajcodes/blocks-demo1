import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from 'components/ui/button';
import { Input } from 'components/ui/input';
import { Label } from 'components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from 'components/ui/card';
import { useAddDemoProduct } from '../../hooks/use-DemoProduct';
import { AddDemoProductInput, DemoProductSchema, DemoProductFormData } from '../../types/DemoProduct.types';

interface DemoProductFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function DemoProductForm({ onSuccess, onCancel }: DemoProductFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: addDemoProduct, isPending } = useAddDemoProduct();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DemoProductFormData>({
    resolver: zodResolver(DemoProductSchema),
    defaultValues: {
      Name: '',
      Price: 0,
      Stock: 0,
    },
  });

  const onSubmit = (data: DemoProductFormData) => {
    setIsSubmitting(true);

    const input: AddDemoProductInput = {
      Name: data.Name,
      Price: data.Price,
      Stock: data.Stock,
    };

    addDemoProduct(
      { input },
      {
        onSuccess: () => {
          reset();
          setIsSubmitting(false);
          onSuccess?.();
        },
        onError: () => {
          setIsSubmitting(false);
        },
      }
    );
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Add Demo Product</CardTitle>
        <CardDescription>Enter the details for the new demo product item</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="Name">Name</Label>
            <Input id="Name" type="text" {...register('Name')} placeholder="Enter name" />
            {errors.Name && <p className="text-sm text-red-500">{errors.Name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="Price">Price</Label>
            <Input
              id="Price"
              type="number"
              step="0.01"
              {...register('Price', { valueAsNumber: true })}
              placeholder="Enter price"
            />
            {errors.Price && <p className="text-sm text-red-500">{errors.Price.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="Stock">Stock</Label>
            <Input
              id="Stock"
              type="number"
              step="1"
              {...register('Stock', { valueAsNumber: true })}
              placeholder="Enter stock"
            />
            {errors.Stock && <p className="text-sm text-red-500">{errors.Stock.message}</p>}
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" disabled={isPending || isSubmitting} className="flex-1">
              {isPending || isSubmitting ? 'Adding...' : 'Add Demo Product'}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel} disabled={isPending || isSubmitting}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}


