export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyTaxCertificateInput {
	/** 증명서의 발급번호 14자리입니다. 공백·하이픈은 지우고 읽습니다. 연계문서는 첫 자리가 `T`입니다. */
	cert_no?: string;
	/** 등록번호입니다. 개인은 주민등록번호 앞 6자리, 사업자는 사업자등록번호 10자리입니다. */
	txpr_no?: string;
	/** 납세자 구분입니다. `01` 개인, `02` 사업자. 보내지 않으면 등록번호 길이로 자동 판정합니다. */
	txpr_clsf?: string;
}
/** 세금 증명서 원본 확인 */
export function verifyTaxCertificate(input: VerifyTaxCertificateInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckTaxInvoiceIssuedInput {
	/** 공급자 사업자등록번호 10자리입니다. */
	splr_no?: string;
	/** 공급받는자 등록번호입니다. 사업자 10자리 또는 주민등록번호 13자리입니다. */
	dmnr_no?: string;
	/** 승인번호입니다. 24자리 이상이며 공백·하이픈은 지우고 읽습니다. */
	etan?: string;
	/** 작성일자(`YYYYMMDD`)입니다. */
	wrt_dt?: string;
	/** 공급가액(원)입니다. 숫자만 받습니다. */
	sum_amt?: string;
}
/** 전자세금계산서 발급사실 확인 */
export function checkTaxInvoiceIssued(input: CheckTaxInvoiceIssuedInput, options?: ApickOptions): Promise<ApickResponse>;

export interface VerifyRegistryDocumentInput {
	/** 발급확인번호 12자리입니다. 2024-1234-5678처럼 하이픈·공백을 넣어도 되고 붙여서 보내도 됩니다. 영문은 대문자로 맞춰 처리합니다. */
	issue_no?: string;
	/** 문서 종류입니다. 기본 `realestate`입니다. 아래 표의 값을 씁니다. 한글 이름(`부동산`·`법인`·`동산채권담보`)도 받습니다. */
	kind?: string;
}
/** 등기·증명서 발급확인 */
export function verifyRegistryDocument(input: VerifyRegistryDocumentInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyTaxCertificate(input: VerifyTaxCertificateInput, options?: ApickOptions): Promise<ApickResponse>;
	checkTaxInvoiceIssued(input: CheckTaxInvoiceIssuedInput, options?: ApickOptions): Promise<ApickResponse>;
	verifyRegistryDocument(input: VerifyRegistryDocumentInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyTaxCertificate;
export default main;
