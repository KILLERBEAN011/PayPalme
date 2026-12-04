"use client";

import { FormEvent, useEffect, useState } from "react";
import { Copy } from "lucide-react";
import { ApiError, apiRequest } from "@/lib/api";
import { formatMoney } from "@/lib/format";

type DepositAddress = {
  id: string;
  asset: string;
  network: string;
  address: string;
};

type DepositRequest = {
  id: string;
  asset: string;
  network: string;
  depositAddress: string;
  amount: string;
  transactionHash: string;
  status: "PENDING" | "CONFIRMED" | "REJECTED";
  creditedAmount: number | null;
  creditedCurrency: string | null;
  createdAt: string;
  reviewedAt: string | null;
};

const inputClass =
  "w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-base shadow-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20";

export default function CryptoPage() {
  const [addresses, setAddresses] = useState<DepositAddress[]>([]);
  const [requests, setRequests] = useState<DepositRequest[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionHash, setTransactionHash] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function loadPage() {
    const [availableAddresses, depositRequests] = await Promise.all([
      apiRequest<DepositAddress[]>("/crypto-deposits/addresses"),
      apiRequest<DepositRequest[]>("/crypto-deposits/requests"),
    ]);
    setAddresses(availableAddresses);
    setRequests(depositRequests);
    setSelectedId((current) =>
      availableAddresses.some((address) => address.id === current)
        ? current
        : (availableAddresses[0]?.id ?? ""),
    );
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest<DepositAddress[]>("/crypto-deposits/addresses"),
      apiRequest<DepositRequest[]>("/crypto-deposits/requests"),
    ])
      .then(([availableAddresses, depositRequests]) => {
        if (!active) return;
        setAddresses(availableAddresses);
        setRequests(depositRequests);
        setSelectedId(availableAddresses[0]?.id ?? "");
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error ? cause.message : "Could not load crypto deposits",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectedAddress = addresses.find(({ id }) => id === selectedId);

  async function submitDepositRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedAddress) return;
    setError(null);
    setNotice(null);
    setSubmitting(true);

    try {
      await apiRequest("/crypto-deposits/requests", {
        method: "POST",
        body: JSON.stringify({
          addressId: selectedAddress.id,
          amount,
          transactionHash,
        }),
      });
      setAmount("");
      setTransactionHash("");
      setNotice("Deposit submitted. It will remain pending until reviewed.");
      try {
        await loadPage();
      } catch {
        setError("Deposit submitted, but the request list could not refresh.");
      }
    } catch (cause) {
      setError(
        cause instanceof ApiError || cause instanceof Error
          ? cause.message
          : "Could not submit deposit",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function copyAddress() {
    if (!selectedAddress) return;
    setError(null);
    try {
      await navigator.clipboard.writeText(selectedAddress.address);
      setNotice("Deposit address copied.");
    } catch {
      setError("Could not copy the address. Select and copy it manually.");
    }
  }

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Crypto deposit</h1>
        <p className="mt-1 text-sm text-gray-500">
          Choose a configured asset and network to see the receiving address.
        </p>
      </header>

      <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
        <p className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          Only send the selected asset over the exact network shown. Crypto
          transfers are generally irreversible.
        </p>

        {loading && <p className="text-sm text-gray-500">Loading deposit methods…</p>}
        {!loading && addresses.length === 0 && (
          <p className="rounded-2xl bg-gray-50 p-4 text-sm text-gray-600">
            No deposit methods are available yet. Please check back later.
          </p>
        )}

        {addresses.length > 0 && (
          <>
            <div>
              <label htmlFor="deposit-method" className="mb-2 block font-semibold">
                Asset and network
              </label>
              <select
                id="deposit-method"
                className={inputClass}
                value={selectedId}
                onChange={(event) => setSelectedId(event.target.value)}
              >
                {addresses.map((address) => (
                  <option key={address.id} value={address.id}>
                    {address.asset} · {address.network}
                  </option>
                ))}
              </select>
            </div>

            {selectedAddress && (
              <div>
                <p className="mb-2 font-semibold">Receiving address</p>
                <div className="flex items-start gap-2 rounded-2xl bg-gray-50 p-4">
                  <code className="min-w-0 flex-1 break-all text-sm">
                    {selectedAddress.address}
                  </code>
                  <button
                    type="button"
                    onClick={() => void copyAddress()}
                    className="shrink-0 rounded-full bg-pale p-3 text-navy"
                    aria-label="Copy deposit address"
                  >
                    <Copy size={18} />
                  </button>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Confirm the asset and network in your sending wallet before
                  sending.
                </p>
              </div>
            )}

            <form onSubmit={submitDepositRequest} className="space-y-4">
              <div>
                <label htmlFor="crypto-amount" className="mb-2 block font-semibold">
                  Amount sent ({selectedAddress?.asset})
                </label>
                <input
                  id="crypto-amount"
                  className={inputClass}
                  inputMode="decimal"
                  autoComplete="off"
                  required
                  maxLength={50}
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  placeholder="0.00000000"
                />
              </div>
              <div>
                <label htmlFor="crypto-txid" className="mb-2 block font-semibold">
                  Transaction ID / hash
                </label>
                <input
                  id="crypto-txid"
                  className={inputClass}
                  autoComplete="off"
                  required
                  minLength={10}
                  maxLength={200}
                  value={transactionHash}
                  onChange={(event) => setTransactionHash(event.target.value)}
                  placeholder="Paste the transaction ID from your wallet"
                />
              </div>
              <button
                type="submit"
                disabled={submitting || !selectedAddress}
                className="w-full rounded-full bg-navy py-4 text-lg font-semibold text-white disabled:opacity-60"
              >
                {submitting ? "Submitting…" : "Submit deposit for review"}
              </button>
            </form>
          </>
        )}
      </section>

      {notice && (
        <p role="status" className="rounded-2xl bg-green-50 p-4 text-green-800">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 p-4 text-red-700">
          {error}
        </p>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Your deposit requests</h2>
        {!loading && requests.length === 0 && (
          <p className="rounded-3xl bg-white p-5 text-sm text-gray-500 shadow-sm">
            No deposit requests yet.
          </p>
        )}
        {requests.map((request) => (
          <article key={request.id} className="space-y-2 rounded-3xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">
                {request.amount} {request.asset} · {request.network}
              </p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  request.status === "PENDING"
                    ? "bg-amber-100 text-amber-900"
                    : request.status === "CONFIRMED"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                }`}
              >
                {request.status === "PENDING"
                  ? "Pending review"
                  : request.status === "CONFIRMED"
                    ? "Confirmed"
                    : "Rejected"}
              </span>
            </div>
            {request.status === "CONFIRMED" &&
              request.creditedAmount !== null &&
              request.creditedCurrency && (
                <p className="text-sm font-semibold text-green-800">
                  Credited{" "}
                  {formatMoney(
                    request.creditedAmount / 100,
                    request.creditedCurrency,
                  )}
                </p>
              )}
            <p className="break-all text-xs text-gray-500">
              Tx ID: {request.transactionHash}
            </p>
            <p className="text-xs text-gray-400">
              Submitted {new Date(request.createdAt).toLocaleString()}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
