import { useState } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";

interface Props {
  onSearch: (company: string) => void;
  isLoading: boolean;
  onCancel: () => void;
}

const EXAMPLES = [
  { name: "Johnson & Johnson", label: "J&J — Mass Tort" },
  { name: "Wells Fargo", label: "Wells Fargo — Regulatory" },
  { name: "Purdue Pharma", label: "Purdue Pharma — Opioid Litigation" },
  { name: "Meta Platforms", label: "Meta — Privacy / Antitrust" },
  { name: "Boeing", label: "Boeing — Product Liability" },
];

export default function SearchForm({ onSearch, isLoading, onCancel }: Props) {
  const [company, setCompany] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (company.trim()) {
      onSearch(company.trim());
    }
  };

  const handleExample = (example: typeof EXAMPLES[0]) => {
    if (isLoading) return;
    setCompany(example.name);
    onSearch(example.name);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Entity name input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-600" />
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Party or entity name"
              className="w-full pl-11 pr-4 py-3.5 glass-input rounded-xl text-ink-100 placeholder:text-ink-600 font-body text-[15px] focus:outline-none focus:border-accent-400 focus:ring-1 focus:ring-accent-400/30 transition-all"
              disabled={isLoading}
            />
          </div>

          {/* Action button */}
          {isLoading ? (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3.5 glass-button text-ink-300 rounded-xl font-medium text-[15px] transition-all flex items-center gap-2 shrink-0"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          ) : (
            <button
              type="submit"
              disabled={!company.trim()}
              className={`px-8 py-3.5 rounded-xl font-semibold text-[15px] transition-all duration-300 shrink-0 ${
                company.trim()
                  ? "glass-button-active text-ink-200"
                  : "glass-input text-ink-600 cursor-default"
              }`}
            >
              Research
            </button>
          )}
        </div>
      </form>

      {/* Example queries */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mt-3 flex flex-wrap gap-2"
        >
          <span className="text-[11px] text-ink-500 uppercase tracking-wider font-medium self-center mr-1">
            Try:
          </span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.name}
              onClick={() => handleExample(ex)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-ink-400 glass-subtle hover:text-ink-200 hover:bg-white/20 transition-all cursor-pointer"
            >
              {ex.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
