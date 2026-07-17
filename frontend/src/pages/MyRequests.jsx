import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Clock } from "lucide-react";
import requestService from "../services/requestService";

const filters = ["All", "Pending", "Accepted", "Rejected", "Completed"];

const MyRequests = () => {
  const [requestData, setRequestData] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState(null);

  const currentUser =
    JSON.parse(localStorage.getItem("user"))?._id ||
    JSON.parse(localStorage.getItem("user"))?.user?._id;

  const fetchUserRequests = async () => {
    try {
      setLoading(true);

      const response = await requestService.getMyRequests();

      if (response.success && response.data) {
        setRequestData(response.data);
      }
    } catch (err) {
      console.error("Failed to load request history:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserRequests();
  }, []);

  const handleRequestAction = async (requestId, actionType) => {
    try {
      setActioningId(requestId);

      let success = false;

      if (actionType === "cancel") {
        const res = await requestService.cancelRequest(requestId);
        success = res.success;
      }

      else if (actionType === "completed") {
        const res = await requestService.updateRequestStatus(
          requestId,
          "completed"
        );
        success = res.success;
      }

      else if (actionType === "contact") {
        const request = requestData.find(
          (r) => (r._id || r.id) === requestId
        );

        if (!request) return;

        alert(`Mentor Details

Name : ${request.mentor?.name}

Email : ${request.mentor?.email}

Phone : ${request.mentor?.phone || "Not Available"}`);

        success = true;
      }

      else if (actionType === "review") {
        console.log("Leave review:", requestId);
        success = true;
      }

      if (success) {
        await fetchUserRequests();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setActioningId(null);
    }
  };

  const filteredRequests = requestData.filter((request) => {
    const matchesFilter =
      selectedFilter === "All" ||
      request.status?.toLowerCase() ===
        selectedFilter.toLowerCase();

    const skill =
      request.skill?.title || "";

    const person =
      request.student?._id === currentUser
        ? request.mentor?.name
        : request.student?.name;

    const matchesSearch =
      skill.toLowerCase().includes(search.toLowerCase()) ||
      (person || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getBadge = (status = "") => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-300";

      case "accepted":
        return "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300";

      case "rejected":
        return "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300";

      case "completed":
        return "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300";

      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400";
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 p-4 transition-colors duration-200">
      <div className="max-w-7xl mx-auto text-slate-900 dark:text-white">

        <h1 className="text-4xl font-bold">
          My Requests
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Track all your mentoring requests in one place.
        </p>

        <div className="relative max-w-xl mt-8">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search requests..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-violet-500"
          />
        </div>

        <div className="flex flex-wrap gap-4 mt-8">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() =>
                setSelectedFilter(filter)
              }
              className={`px-5 py-2 rounded-full text-sm font-medium ${
                selectedFilter === filter
                  ? "bg-violet-600 text-white"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-16 text-center animate-pulse">
            Loading requests...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-10">
                      {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => {
                const currentId = request._id || request.id;
                const isProcessing = actioningId === currentId;

                const isStudent =
                  request.student?._id === currentUser;

                const isMentor =
                  request.mentor?._id === currentUser;

                return (
                  <div
                    key={currentId}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:border-violet-500 transition-all duration-300"
                  >
                    <h2 className="text-2xl font-bold">
                      {request.skill?.title}
                    </h2>

                    <p className="text-slate-400 mt-3 text-sm">
                      {isStudent ? "Mentor" : "Student"}
                    </p>

                    <p className="font-semibold text-lg">
                      {isStudent
                        ? request.mentor?.name
                        : request.student?.name}
                    </p>

                    <p className="text-slate-400 mt-5 text-sm">
                      Requested On
                    </p>

                    <p className="text-sm font-medium">
                      {request.createdAt
                        ? new Date(
                            request.createdAt
                          ).toLocaleDateString()
                        : "Recent"}
                    </p>

                    <div className="mt-6">
                      <span
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${getBadge(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <div className="mt-8">

                      {/* Pending -> Student */}
                      {request.status?.toLowerCase() === "pending" &&
                        isStudent && (
                          <button
                            onClick={() =>
                              handleRequestAction(
                                currentId,
                                "cancel"
                              )
                            }
                            disabled={isProcessing}
                            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                          >
                            {isProcessing
                              ? "Processing..."
                              : "Cancel Request"}
                          </button>
                        )}

                      {/* Accepted -> Student */}
                      {request.status?.toLowerCase() === "accepted" &&
                        isStudent && (
                          <button
                            onClick={() =>
                              handleRequestAction(
                                currentId,
                                "contact"
                              )
                            }
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
                          >
                            Contact Mentor
                          </button>
                        )}

                      {/* Accepted -> Mentor */}
                      {request.status?.toLowerCase() === "accepted" &&
                        isMentor && (
                          <button
                            onClick={() =>
                              handleRequestAction(
                                currentId,
                                "completed"
                              )
                            }
                            disabled={isProcessing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
                          >
                            {isProcessing
                              ? "Updating..."
                              : "Mark as Completed"}
                          </button>
                        )}

                      {/* Completed -> Student */}
                      {request.status?.toLowerCase() === "completed" &&
                        isStudent && (
                          <button
                            onClick={() =>
                              handleRequestAction(
                                currentId,
                                "review"
                              )
                            }
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold"
                          >
                            Leave Review
                          </button>
                        )}

                      {/* Completed -> Mentor */}
                      {request.status?.toLowerCase() === "completed" &&
                        isMentor && (
                          <div className="w-full bg-emerald-100 dark:bg-emerald-600/20 text-emerald-700 dark:text-emerald-300 py-3 rounded-xl text-center font-semibold">
                            ✓ Session Completed
                          </div>
                        )}

                      {/* Rejected */}
                      {request.status?.toLowerCase() === "rejected" && (
                        <Link
                          to="/browse"
                          className="block text-center bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold"
                        >
                          Browse Other Mentors
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
                            <div className="col-span-full">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl py-20 text-center shadow-sm">

                  <Clock
                    size={70}
                    className="mx-auto text-violet-500"
                  />

                  <h2 className="text-3xl font-bold mt-6">
                    No Requests Found
                  </h2>

                  <p className="text-slate-500 dark:text-slate-400 mt-4">
                    No match found for this category.
                  </p>

                  <Link
                    to="/browse"
                    className="inline-block mt-8 bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-xl font-semibold"
                  >
                    Browse Skills
                  </Link>

                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-14 bg-gradient-to-r from-violet-600 via-purple-700 to-fuchsia-700 rounded-3xl p-10 text-white shadow-xl">
          <h2 className="text-4xl font-bold">
            Start Your Learning Journey 🚀
          </h2>

          <p className="mt-5 text-purple-100 leading-8 max-w-3xl">
            Connect with experienced mentors and expand your knowledge one
            skill at a time.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              to="/browse"
              className="bg-white text-violet-700 font-semibold px-8 py-3 rounded-xl hover:bg-slate-100 transition"
            >
              Browse Skills
            </Link>

            <Link
              to="/dashboard"
              className="bg-slate-900/40 hover:bg-slate-900/60 text-white border border-white/20 px-8 py-3 rounded-xl font-semibold transition"
            >
              Go to Dashboard
            </Link>

          </div>
        </div>

        <div className="mt-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-4">
            Your Progress
          </h2>

          <p className="text-slate-600 dark:text-slate-400 leading-8">
            Your complete request history and skill exchange metrics will
            sync automatically here.
          </p>
        </div>

      </div>
    </div>
  );
};

export default MyRequests;