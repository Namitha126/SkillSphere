import { useEffect, useState } from "react";
import discussionService from "../services/discussionService";
import { Search } from "lucide-react";
import AskQuestionModal from "../components/AskQuestionModal";


const Discussions = () => {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [replyText, setReplyText] = useState({});
  const [openReplies, setOpenReplies] = useState({});

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    try {
      const data = await discussionService.getDiscussions();
      setDiscussions(data.discussions);
    } catch (error) {
      console.error("Error fetching discussions:", error);
    } finally {
      setLoading(false);
    }
    
  };

  const handleCreateDiscussion = async (discussionData) => {
    try {
      await discussionService.createDiscussion(discussionData);
      fetchDiscussions();
      setOpenModal(false);
    } catch (error) {
      console.error("Error creating discussion:", error);
    }
  };
  const handleReply = async (discussionId) => {
  if (!replyText[discussionId]?.trim()) return;

  try {
    await discussionService.addReply(
      discussionId,
      replyText[discussionId]
    );

    setReplyText({
      ...replyText,
      [discussionId]: "",
    });

    fetchDiscussions();
  } catch (error) {
    console.error(error);
  }
};
  

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <h2 className="text-lg font-semibold text-slate-600 dark:text-slate-300">
          Loading discussions...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Community Discussions
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Ask questions, share knowledge, and learn together.
          </p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold transition"
        >
          + Ask Question
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search discussions..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-violet-500 focus:outline-none"
        />
      </div>

      {/* Ask Question Modal */}
      <AskQuestionModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleCreateDiscussion}
      />

      {/* Discussion List */}
      {discussions.length === 0 ? (
        <p className="text-slate-700 dark:text-slate-300">
          No discussions yet. Be the first to ask a question!
        </p>
      ) : (
        discussions.map((discussion) => (
  <div
    key={discussion._id}
    className="
      bg-white dark:bg-slate-900
      border border-slate-200 dark:border-slate-700
      rounded-2xl
      p-6
      mb-5
      shadow-sm dark:shadow-none
      hover:border-violet-500
      transition-all duration-300
    "
  >
    {/* Title */}
    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
      {discussion.title}
    </h2>

    {/* Description */}
    <p className="mt-3 text-slate-600 dark:text-slate-300">
      {discussion.description}
    </p>

    {/* Tags */}
    <div className="flex flex-wrap gap-2 mt-4">
      {discussion.tags?.map((tag, index) => (
        <span
          key={index}
          className="
            bg-violet-100 dark:bg-violet-900/40
            text-violet-700 dark:text-violet-300
            px-3 py-1
            rounded-full
            text-sm
            font-medium
          "
        >
          #{tag}
        </span>
      ))}
    </div>

    {/* Footer */}
    <div className="flex justify-between items-center mt-6 text-sm text-slate-500 dark:text-slate-400">
      <span className="flex items-center gap-2">
        👤 {discussion.author?.name}
      </span>

      <span>
        {new Date(discussion.createdAt).toLocaleDateString()}
      </span>
    </div>

    {/* View Replies Button */}
    <button
      onClick={() =>
        setOpenReplies({
          ...openReplies,
          [discussion._id]: !openReplies[discussion._id],
        })
      }
      className="mt-4 text-violet-600 dark:text-violet-400 font-medium hover:underline"
    >
      {openReplies[discussion._id]
        ? "Hide Replies"
        : `View Replies (${discussion.replies?.length || 0})`}
    </button>

    {/* Replies Section */}
    {openReplies[discussion._id] && (
      <div className="mt-5 border-t border-slate-200 dark:border-slate-700 pt-4">

        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
          Replies ({discussion.replies?.length || 0})
        </h3>

        {discussion.replies?.length > 0 ? (
          discussion.replies.map((reply) => (
            <div
              key={reply._id}
              className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3 mb-3"
            >
              <p className="font-semibold text-slate-900 dark:text-white">
                {reply.user?.name}
              </p>

              <p className="text-slate-600 dark:text-slate-300">
                {reply.text}
              </p>
            </div>
          ))
        ) : (
          <p className="text-slate-500 dark:text-slate-400 mb-3">
            No replies yet.
          </p>
        )}

        <div className="flex gap-3 mt-4">
          <input
            type="text"
            placeholder="Write a reply..."
            value={replyText[discussion._id] || ""}
            onChange={(e) =>
              setReplyText({
                ...replyText,
                [discussion._id]: e.target.value,
              })
            }
            className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-slate-900 dark:text-white"
          />

                    <button
            onClick={() => handleReply(discussion._id)}
            className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white"
          >
            Reply
          </button>
        </div>

      </div>
    )}
  </div>
))
      )}
    </div>
  );
};

export default Discussions;