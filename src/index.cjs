'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyTaxCertificate: { path: "/rest/tax_cert_verify", method: "POST" },
	checkTaxInvoiceIssued: { path: "/rest/tax_invoice_third_party_check", method: "POST" },
	verifyRegistryDocument: { path: "/rest/registry_doc_verify", method: "POST" },
};

/** 세금 증명서 원본 확인 */
function verifyTaxCertificate(input, options) {
	return request(OPS.verifyTaxCertificate, input, options);
}

/** 전자세금계산서 발급사실 확인 */
function checkTaxInvoiceIssued(input, options) {
	return request(OPS.checkTaxInvoiceIssued, input, options);
}

/** 등기·증명서 발급확인 */
function verifyRegistryDocument(input, options) {
	return request(OPS.verifyRegistryDocument, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyTaxCertificate: bind(verifyTaxCertificate),
		checkTaxInvoiceIssued: bind(checkTaxInvoiceIssued),
		verifyRegistryDocument: bind(verifyRegistryDocument),
	};
}

module.exports = verifyTaxCertificate;
module.exports.default = verifyTaxCertificate;
Object.assign(module.exports, { verifyTaxCertificate, checkTaxInvoiceIssued, verifyRegistryDocument, createClient, ApickError });
