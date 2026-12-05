export type SnapTransactionResponse = {
  token: string;
  redirect_url: string;
};

export type MidtransVaNumber = {
  bank?: string;
  va_number?: string;
};

export type MidtransNotification = {
  transaction_time?: string;
  transaction_status: string;
  transaction_id?: string;
  status_message?: string;
  status_code?: string;
  signature_key?: string;
  payment_type?: string;
  order_id: string;
  merchant_id?: string;
  gross_amount?: string;
  fraud_status?: string;
  currency?: string;
  va_numbers?: MidtransVaNumber[];
  permata_va_number?: string;
};

export type MidtransStatusResponse = {
  transaction_status: string;
  transaction_id?: string;
  status_code?: string;
  status_message?: string;
  payment_type?: string;
  order_id: string;
  gross_amount?: string;
  fraud_status?: string;
  va_numbers?: MidtransVaNumber[];
  permata_va_number?: string;
};

export type SnapResult = {
  order_id: string;
  transaction_status: string;
  status_code?: string;
  transaction_id?: string;
  gross_amount?: string;
  payment_type?: string;
  fraud_status?: string;
};

export type SnapCallbacks = {
  onSuccess?: (result: SnapResult) => void;
  onPending?: (result: SnapResult) => void;
  onError?: (result: SnapResult) => void;
  onClose?: () => void;
};

export type SnapInstance = {
  pay: (token: string, callbacks?: SnapCallbacks) => void;
};

declare global {
  interface Window {
    snap?: SnapInstance;
  }
}
