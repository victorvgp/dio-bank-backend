import { HttpResponse } from "../models/httpResponse.model";
import { StatusCode } from "./status-code";

export const OK = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: StatusCode.OK,
    body: data,
  };
};

export const created = async (): Promise<HttpResponse> => {
  return {
    statusCode: StatusCode.CREATED,
    body: {
      message: "successsful",
    },
  };
};

export const noContent = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: StatusCode.NO_CONTENT,
    body: null,
  };
};

export const badRequest = async (): Promise<HttpResponse> => {
  return {
    statusCode: StatusCode.BAD_REQUEST,
    body: null,
  };
};
