import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Sparkles, PlusCircle } from "lucide-react";

const AddSkill = () => {
  const navigate = useNavigate();

  const [skill, setSkill] = useState({
    title: "",
    category: "Frontend",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/skills", skill);

      alert("Skill listed successfully!");
      navigate("/browse");

    } catch (err) {
      console.error(
        "Submission failed:",
        err.response?.data?.message || err.message
      );
      alert("Failed to add skill. Please check your permissions.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 px-6 py-12">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">

          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-2xl bg-violet-100 dark:bg-violet-900">
              <Sparkles 
                size={40}
                className="text-violet-600 dark:text-violet-300"
              />
            </div>
          </div>


          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            Share Your Skill
          </h1>

          <p className="mt-3 text-slate-500 dark:text-slate-400">
            Create a skill listing and help others learn from your expertise.
          </p>

        </div>



        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="
          bg-white dark:bg-slate-900
          border border-slate-200 dark:border-slate-800
          rounded-3xl
          shadow-xl
          p-8
          "
        >

          {/* Skill Name */}
          <label className="font-semibold text-slate-700 dark:text-slate-200">
            Skill Name
          </label>

          <input
            type="text"
            value={skill.title}
            onChange={(e)=>
              setSkill({...skill,title:e.target.value})
            }
            placeholder="Example: React Development"
            className="
            w-full mt-2 p-4 rounded-xl
            bg-slate-50 dark:bg-slate-950
            border border-slate-200 dark:border-slate-700
            outline-none
            focus:ring-2 focus:ring-violet-500
            "
            required
          />



          {/* Category */}
          <label className="block mt-6 font-semibold text-slate-700 dark:text-slate-200">
            Category
          </label>

          <select
            value={skill.category}
            onChange={(e)=>
              setSkill({...skill,category:e.target.value})
            }
            className="
            w-full mt-2 p-4 rounded-xl
            bg-slate-50 dark:bg-slate-950
            border border-slate-200 dark:border-slate-700
            outline-none
            focus:ring-2 focus:ring-violet-500
            "
          >

            <option>Frontend</option>
            <option>Backend</option>
            <option>Programming</option>
            <option>Database</option>
            <option>Design</option>
            <option>AI/ML</option>

          </select>



          {/* Description */}
          <label className="block mt-6 font-semibold text-slate-700 dark:text-slate-200">
            Description
          </label>


          <textarea
            rows="5"
            value={skill.description}
            onChange={(e)=>
              setSkill({...skill,description:e.target.value})
            }
            placeholder="Explain what learners will gain from this skill..."
            className="
            w-full mt-2 p-4 rounded-xl
            bg-slate-50 dark:bg-slate-950
            border border-slate-200 dark:border-slate-700
            outline-none
            resize-none
            focus:ring-2 focus:ring-violet-500
            "
            required
          />



          {/* Preview */}
          {skill.title && (
            <div className="
            mt-8 p-5 rounded-2xl
            bg-violet-50 dark:bg-violet-950
            border border-violet-200 dark:border-violet-800
            ">

              <p className="text-sm text-violet-600 dark:text-violet-300 font-semibold">
                Preview
              </p>

              <h3 className="text-xl font-bold mt-2 dark:text-white">
                {skill.title}
              </h3>

              <span className="
              inline-block mt-3 px-3 py-1 rounded-full
              bg-violet-600 text-white text-sm
              ">
                {skill.category}
              </span>

              <p className="mt-3 text-slate-600 dark:text-slate-300">
                {skill.description}
              </p>

            </div>
          )}



          {/* Submit */}
          <button
            disabled={loading}
            className="
            mt-8 w-full
            flex items-center justify-center gap-2
            bg-gradient-to-r from-violet-600 to-purple-600
            hover:from-violet-700 hover:to-purple-700
            text-white
            py-4 rounded-xl
            font-bold
            transition
            disabled:opacity-50
            "
          >

            <PlusCircle size={20}/>

            {loading ? "Creating..." : "Add Skill Listing"}

          </button>


        </form>

      </div>

    </div>
  );
};

export default AddSkill;