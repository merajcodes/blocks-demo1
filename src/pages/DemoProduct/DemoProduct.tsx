import { useCallback, useEffect, useState } from 'react';
import { Button } from 'components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from 'components/ui/dialog';
import DataTable from 'components/blocks/data-table/data-table';
import { useGetDemoProducts } from 'features/DemoProduct/hooks/use-DemoProduct';
import { DemoProductItem } from 'features/DemoProduct/types/DemoProduct.types';
import { DemoProductForm } from 'features/DemoProduct/component/DemoProduct-form/DemoProduct-form';
import { createDemoProductColumns } from './DemoProduct-columns';

interface PaginationState {
  pageIndex: number;
  pageSize: number;
  totalCount: number;
}

export function DemoProduct() {
  const columns = createDemoProductColumns();
  const [tableData, setTableData] = useState<DemoProductItem[]>([]);
  const [paginationState, setPaginationState] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
    totalCount: 0,
  });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const {
    data,
    isLoading,
    error,
  } = useGetDemoProducts({
    pageNo: paginationState.pageIndex + 1,
    pageSize: paginationState.pageSize,
  });

  const response = data as unknown as { DemoProducts: any };

  useEffect(() => {
    if (response?.DemoProducts?.items) {
      const mapped = response.DemoProducts.items.map((item: DemoProductItem) => ({
        ItemId: item.ItemId,
        Name: item.Name,
        Price: item.Price,
        Stock: item.Stock,
        CreatedBy: item.CreatedBy,
        CreatedDate: item.CreatedDate,
        LastUpdatedBy: item.LastUpdatedBy,
        LastUpdatedDate: item.LastUpdatedDate,
        IsDeleted: item.IsDeleted,
        Language: item.Language,
        OrganizationIds: item.OrganizationIds,
      }));
      setTableData(mapped);
      setPaginationState((prev) => ({
        ...prev,
        totalCount: response.DemoProducts.totalCount ?? 0,
      }));
    }
  }, [response]);

  const handlePaginationChange = useCallback(
    (newPagination: { pageIndex: number; pageSize: number }) => {
      setPaginationState((prev) => ({
        ...prev,
        pageIndex: newPagination.pageIndex,
        pageSize: newPagination.pageSize,
      }));
    },
    []
  );

  const handleAddSuccess = () => {
    setIsAddModalOpen(false);
  };

  return (
    <div className="flex w-full flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Demo Product</h1>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Demo Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Demo Product</DialogTitle>
            </DialogHeader>
            <DemoProductForm onSuccess={handleAddSuccess} onCancel={() => setIsAddModalOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <DataTable
        data={tableData}
        columns={columns}
        isLoading={isLoading}
        error={error instanceof Error ? error : null}
        pagination={{
          pageIndex: paginationState.pageIndex,
          pageSize: paginationState.pageSize,
          totalCount: paginationState.totalCount,
        }}
        manualPagination={true}
        onPaginationChange={handlePaginationChange}
      />
    </div>
  );
}

export default DemoProduct;


