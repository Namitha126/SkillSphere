import { useState, useEffect } from "react";
import API from "../services/api";
import {
  Bell,
  CheckCircle,
  UserPlus,
  XCircle,
  Clock,
  Trash2,
} from "lucide-react";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get("/notifications");
      setNotifications(response.data.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------
  // Mark notification as read
  // -----------------------------
  const handleMarkAsRead = async (id) => {
    try {
      await API.put(`/notifications/${id}`);

      setNotifications((prev) =>
        prev.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  // -----------------------------
  // Accept / Reject Request
  // -----------------------------
  const handleRequestStatus = async (requestId, status) => {
    try {
      await API.put(`/requests/${requestId}`, {
        status,
      });

      alert(`Request ${status} successfully.`);

      fetchNotifications();
    } catch (error) {
      console.error(error);
      alert("Unable to update request.");
    }
  };

  // -----------------------------
  // Delete Notification
  // -----------------------------
  const handleDelete = async (id) => {
    try {
      await API.delete(`/notifications/${id}`);

      setNotifications((prev) =>
        prev.filter((notification) => notification._id !== id)
      );
    } catch (error) {
      console.error(error);
      alert("Unable to delete notification.");
    }
  };

  // -----------------------------
  // Notification Icon
  // -----------------------------
  const getIcon = (type) => {
    switch (type) {
      case "request_received":
        return <UserPlus className="text-violet-600" size={24} />;

      case "request_accepted":
        return <CheckCircle className="text-green-600" size={24} />;

      case "request_rejected":
        return <XCircle className="text-red-600" size={24} />;

      default:
        return <Bell className="text-blue-600" size={24} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl">
        Loading notifications...
      </div>
    );
  }
    return (
    <div className="min-h-screen bg-white dark:bg-slate-950 p-8 transition-colors duration-200">
      <div className="max-w-5xl mx-auto text-slate-900 dark:text-white">

        <h1 className="text-4xl font-bold">Notifications</h1>

        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Stay updated with your requests and mentoring activities.
        </p>

        {notifications.length === 0 ? (
          <div className="mt-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-16 text-center">
            <Bell size={70} className="mx-auto text-violet-500" />
            <h2 className="text-3xl font-bold mt-6">
              No Notifications
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              You're all caught up!
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-5">

            {notifications.map((notification) => (

              <div
                key={notification._id}
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 shadow-sm transition ${
                  notification.isRead
                    ? "border-slate-200 dark:border-slate-800"
                    : "border-violet-500 ring-1 ring-violet-500/20"
                }`}
              >
                <div className="flex justify-between gap-4">

                  <div className="flex gap-5">

                    <div className="bg-violet-100 dark:bg-violet-900 p-3 rounded-xl">
                      {getIcon(notification.type)}
                    </div>

                    <div>

                      <h3 className="text-xl font-semibold">
                        {notification.sender?.name || "System"}
                      </h3>

                      <p className="mt-2 text-slate-600 dark:text-slate-400">
                        {notification.message}
                      </p>

                      <div className="flex items-center gap-2 mt-4 text-sm text-slate-500">
                        <Clock size={16} />
                        {new Date(notification.createdAt).toLocaleString()}
                      </div>

                    </div>

                  </div>

                  <div className="flex flex-wrap gap-3 justify-end">

                    {notification.type === "request_received" &&
                      notification.relatedRequest &&
                      notification.relatedRequest.status === "pending" && (
                        <>
                          <button
                            onClick={() =>
                              handleRequestStatus(
                                notification.relatedRequest._id,
                                "accepted"
                              )
                            }
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition"
                          >
                            Accept
                          </button>

                          <button
                            onClick={() =>
                              handleRequestStatus(
                                notification.relatedRequest._id,
                                "rejected"
                              )
                            }
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition"
                          >
                            Reject
                          </button>
                        </>
                      )}

                    {!notification.isRead && (
                      <button
                        onClick={() =>
                          handleMarkAsRead(notification._id)
                        }
                        className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-xl transition"
                      >
                        Mark as Read
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(notification._id)}
                      className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition"
                    >
                      <Trash2 size={18} />
                      Delete
                    </button>

                  </div>

                </div>
              </div>

            ))}

          </div>
        )}

      </div>
    </div>
  );
};

export default Notifications;