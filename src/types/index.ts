export type DecodeStatus = 'idle' | 'success' | 'warning' | 'error';

export type VinDecodeResult = {
  Value: string | null;
  ValueId: string | null;
  Variable: string;
  VariableId: number;
};

export type VehicleVariable = {
  ID: number;
  Name: string;
  Description: string;
  DataType: string;
  GroupName: string | null;
};

export type NhtsaResponse<T> = {
  Count: number;
  Message: string;
  SearchCriteria: string | null;
  Results: T[];
};

export type DecodeEntry = {
  vin: string;
  message: string;
  summary: string;
  results: VinDecodeResult[];
  rawResults: VinDecodeResult[];
  decodedAt: number;
  ok?: boolean;
};

export type VariableCache = {
  results: VehicleVariable[];
};
