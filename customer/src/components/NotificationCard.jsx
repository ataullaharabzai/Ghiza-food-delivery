function NotificationCard({title, description, time, Icon}) {

  return (
    <div className="bg-(--surface) border border-(--border) p-3 rounded-md">
      <div className="flex justify-between items-start gap-4">
        <div className={`${title === 'Order delivered' ? 'bg-(--color-success-bg) text-(--color-success) p-3 rounded-md' : title === 'Order cancelled' ? 'bg-(--color-danger-bg) text-(--color-danger) p-3 rounded-md' : 'bg-(--highlight) p-3 rounded-md text-(--primary) '}`}>
          <Icon size='20' />
        </div>
        <div>
          <p className="text-(--text) text-[16px] font-bold">{title}</p>
          <p className="text-[13px] text-(--metadata)">{description}</p>
          <p className="text-sm text-(--metadata) mt-1">{time}</p>
        </div>
        <div className="h-2 w-2 bg-(--primary) rounded-full p-1.5"></div>
      </div>
    </div>
  );
}

export default NotificationCard;
