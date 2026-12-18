import { Bike, Check, Tag, X } from "lucide-react";
import NotificationCard from "../components/NotificationCard";
import BackButton from "../components/BackButton";

function Notifications() {
  return (
    <main className="p-6 bg-(--bg) pb-25 min-h-screen">
      <header className="flex justify-between items-center">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <BackButton fallback="/home" />
            <h1 className="text-2xl font-bold">Notifications</h1>
          </div>
        </div>
        <p className="text-(--primary-hover)">Mark all read</p>
      </header>
      <div className="mt-6 space-y-2">
        <p className="text-(--metadata) mb-1">Today</p>
        <NotificationCard
          title={`Your order is on the way`}
          description={`Burger Barn order #48213 will arrive in about 10 minutes.`}
          time={`10:08`}
          Icon={Bike}
        />
        <NotificationCard
          title={`20% off your next order`}
          description={`Use the offer before Friday. It is added to your cart automatically.`}
          time={`08:30`}
          Icon={Tag }
        />
      </div>
      <div className="mt-6 space-y-2">
        <p className="text-(--metadata) mb-1">Earlier</p>
        <NotificationCard
          title={`Order delivered`}
          description={`Spice Route order #47602 was delivered. Enjoy your meal!`}
          time={`Oct 17 · 19:45`}
          Icon={Check}
        />
        <NotificationCard
          title={`Order cancelled`}
          description={`Noodle Lab order #45317 was cancelled. $15.60 was refunded.`}
          time={`Oct 9 · 20:42`}
          Icon={X }
        />
      </div>
    </main>
  );
}

export default Notifications;
