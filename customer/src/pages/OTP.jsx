import Button from "../components/Button";

const OTP = () => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, ""];

  return (
    <div className="w-full flex min-h-screen items-center justify-center bg-(--bg) px-4">
      <div className="w-full p-5">
        <div className="mb-5 flex items-start justify-start flex-col">
          <h2 className="text-3xl font-bold mb-5 animate-bounce text-(--primary)">Ghiza</h2>
          <h1 className="text-center text-[22px] font-bold text-(--text)">
            Verify and continue
          </h1>

          <p className="text-center text-[11px] text-(--metadata)">
            We sent a 4-digit code to your number.
          </p>
        </div>

        <div className="mb-2 w-full flex justify-center gap-2.5">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-14 w-full mb-2 rounded-sm border border-(--border)"
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {numbers.map((number, index) => (
            <div key={index} className={number === "" ? "invisible" : ""}>
              <Button>{number}</Button>
            </div>
          ))}
        </div>

        <div className="mt-2.5">
          <Button variant="primary">Verify and continue</Button>
        </div>

        <p className="mt-2 text-center text-[10px] text-(--metadata)">
          Didn't receive a code? <span className="ml-0.5 text-(--primary-hover) text-[12px]">Resend code</span>
        </p>
      </div>
    </div>
  );
};

export default OTP;
