import { Share2, Wallet as WalletIcon } from "lucide-react";
import Transaction from "../components/Transaction";
import BackButton from "../components/BackButton";

const transactions = [
  { id: "#GH-450", date: "14 Sep", amount: "810" },
  { id: "#GH-200", date: "10 Feb", amount: "510" },
  { id: "#GH-100", date: "12 Aug", amount: "420" },
];

function Wallet() {
  return (
    <main className="min-h-screen bg-(--bg) p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-4">
        <BackButton fallback="/settings" />

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-sky-500 p-6 text-(--surface) sm:p-7">
            <p className="text-sm font-semibold text-(--surface)">
              AVAILABLE BALANCE
            </p>

            <h1 className="mt-4 text-3xl font-bold"><span className="text-[18px]">AFN</span> 1,250</h1>

            <button
              type="button"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-(--surface) px-4 py-3 font-semibold text-sky-500 transition hover:bg-gray-100 sm:w-auto sm:min-w-72"
            >
              <WalletIcon size={19} />
              Top up with HesabPay
            </button>
          </div>

          <div className="rounded-xl border border-(--border) bg-(--surface) p-6 sm:p-7">
            <h2 className="text-2xl font-semibold text-(--text)">
              Invite a friend
            </h2>

            <p className="mt-3 text-sm leading-6 text-(--metadata) sm:text-base">
              They get AFN 100 off, you get AFN 100 when they order.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center justify-center rounded-xl bg-(--highlight) px-4 py-2.5 text-lg text-(--primary)">
                ATA-104
              </div>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText("ATA-104");
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-(--primary) px-6 py-3 text-(--surface) transition hover:bg-(--primary-hover)"
              >
                <Share2 size={18} />
                Share
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium text-(--metadata)">
            YOUR CODES
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-center justify-between gap-3 rounded-xl border border-(--border) bg-(--surface) p-5">
              <div>
                <h3 className="font-semibold text-(--text) sm:text-lg">
                  20% off your first order
                </h3>
                <p className="text-sm text-(--metadata)">
                  Up to AFN 200 - ends Sunday
                </p>
              </div>

              <span className="shrink-0 rounded-xl bg-(--highlight) px-3 py-2.5 text-sm text-(--primary)">
                GHIZA 20
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-(--border) bg-(--surface) p-5">
              <div>
                <h3 className="font-semibold text-(--text) sm:text-lg">
                  Free delivery
                </h3>
                <p className="text-sm text-(--metadata)">On orders over AFN 500</p>
              </div>

              <span className="shrink-0 rounded-xl bg-(--highlight) px-3 py-2.5 text-sm text-(--primary)">
                NO FEE
              </span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-medium text-(--metadata)">
            TRANSACTIONS
          </h2>

          <div className="overflow-hidden rounded-xl">
            {transactions.map((transaction) => (
              <Transaction
                key={transaction.id}
                id={transaction.id}
                date={transaction.date}
                amount={transaction.amount}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Wallet;
