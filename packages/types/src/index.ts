export {
  mockCatalogueProducts,
  type MockCatalogueProduct,
} from './mock-catalogue';

export type ApiHealthResponse = {
  status: 'ok';
  timestamp: string;
  service: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

export type ApiErrorResponse = {
  statusCode: number;
  message: string;
  error?: string;
};

export type MockOrderItemInput = {
  productId: string;
  quantity: number;
};

export type CreateMockOrderRequest = {
  email: string;
  items: MockOrderItemInput[];
};

export type MockOrderItemSummary = {
  productId: string;
  name: string;
  quantity: number;
  unitPricePence: number;
  lineTotalPence: number;
};

export type MockOrderResponse = {
  orderId: string;
  email: string;
  itemCount: number;
  totalPence: number;
  totalLabel: string;
  items: MockOrderItemSummary[];
};
