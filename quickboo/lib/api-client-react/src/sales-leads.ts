import { useMutation, useQuery } from "@tanstack/react-query";
import { customFetch } from "./custom-fetch";

export interface SalesLead {
  id: number;
  firstName: string;
  lastName: string;
  email?: string | null;
  mobile?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSalesLeadBody {
  firstName: string;
  lastName: string;
  email?: string | null;
  mobile?: string | null;
}

export const getListSalesLeadsQueryKey = () => ["/api/sales-leads"] as const;

export function useListSalesLeads() {
  return useQuery({
    queryKey: getListSalesLeadsQueryKey(),
    queryFn: () => customFetch<SalesLead[]>("/api/sales-leads"),
  });
}

export function useCreateSalesLead() {
  return useMutation({
    mutationFn: (data: CreateSalesLeadBody) =>
      customFetch<SalesLead>("/api/sales-leads", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  });
}

export function useUpdateSalesLead() {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateSalesLeadBody> }) =>
      customFetch<SalesLead>(`/api/sales-leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
  });
}

export function useDeleteSalesLead() {
  return useMutation({
    mutationFn: (id: number) =>
      customFetch<void>(`/api/sales-leads/${id}`, {
        method: "DELETE",
      }),
  });
}
