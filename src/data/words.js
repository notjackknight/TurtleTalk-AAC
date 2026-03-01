/**
 * TurtleTalk AAC — Word vocabulary data
 *
 * Each word has:
 *   text  — the label shown on the button & spoken aloud
 *   color — CSS class for the category color
 *   image — path to the icon image in /public/images/
 *   emoji — fallback emoji shown if the image file is missing
 */

const words = [
    // ── Actions (green) ──────────────────────────────────────
    { text: "Yes", color: "action", image: "/images/yes.webp", emoji: "✅" },
    { text: "No", color: "action", image: "/images/no.webp", emoji: "❌" },
    { text: "Stop", color: "action", image: "/images/stop.webp", emoji: "✋" },
    { text: "Go", color: "action", image: "/images/go.webp", emoji: "➡️" },
    { text: "More", color: "action", image: "/images/more.webp", emoji: "➕" },
    { text: "All Done", color: "action", image: "/images/all_done.webp", emoji: "🏁" },

    // ── Needs (blue) ─────────────────────────────────────────
    { text: "Want", color: "need", image: "/images/want.webp", emoji: "👉" },
    { text: "Help", color: "need", image: "/images/help.webp", emoji: "🤝" },
    { text: "Eat", color: "need", image: "/images/eat.webp", emoji: "🍽️" },
    { text: "Drink", color: "need", image: "/images/drink.webp", emoji: "🥤" },
    { text: "Bathroom", color: "need", image: "/images/bathroom.webp", emoji: "🚽" },
    { text: "Sleep", color: "need", image: "/images/sleep.webp", emoji: "🌙" },

    // ── Feelings (pink) ──────────────────────────────────────
    { text: "Happy", color: "feeling", image: "/images/happy.webp", emoji: "😊" },
    { text: "Sad", color: "feeling", image: "/images/sad.webp", emoji: "😢" },
    { text: "Hurt", color: "feeling", image: "/images/hurt.webp", emoji: "🩹" },
    { text: "Cold", color: "feeling", image: "/images/cold.webp", emoji: "❄️" },
    { text: "Hot", color: "feeling", image: "/images/hot.webp", emoji: "🔥" },

    // ── People (gray) ────────────────────────────────────────
    { text: "Mom", color: "people", image: "/images/mom.webp", emoji: "👩" },
    { text: "Dad", color: "people", image: "/images/dad.webp", emoji: "👨" },

    // ── Places (yellow/gold) ─────────────────────────────────
    { text: "Home", color: "place", image: "/images/home.webp", emoji: "🏠" },
    { text: "School", color: "place", image: "/images/school.webp", emoji: "🏫" },
    { text: "Outside", color: "place", image: "/images/outside.webp", emoji: "🌳" },
    { text: "Inside", color: "place", image: "/images/inside.webp", emoji: "🏡" },
    { text: "Car", color: "place", image: "/images/car.webp", emoji: "🚗" },

    // ── Entertainment (purple) ───────────────────────────────
    { text: "Music", color: "entertainment", image: "/images/music.webp", emoji: "🎵" },
    { text: "Book", color: "entertainment", image: "/images/book.webp", emoji: "📖" },
    { text: "TV", color: "entertainment", image: "/images/tv.webp", emoji: "📺" },
    { text: "Toy", color: "entertainment", image: "/images/toy.webp", emoji: "🧸" },
    { text: "Ball", color: "entertainment", image: "/images/ball.webp", emoji: "⚽" },

    // ── Activities (orange) ──────────────────────────────────
    { text: "Play", color: "activity", image: "/images/play.webp", emoji: "🎮" },
    { text: "Come", color: "activity", image: "/images/come.webp", emoji: "🫱" },
    { text: "Jump", color: "activity", image: "/images/jump.webp", emoji: "🦘" },
    { text: "Run", color: "activity", image: "/images/run.webp", emoji: "🏃" },
    { text: "Walk", color: "activity", image: "/images/walk.webp", emoji: "🚶" },

    // ── Descriptions (red) ───────────────────────────────────
    { text: "Big", color: "description", image: "/images/big.webp", emoji: "🔵" },
    { text: "Small", color: "description", image: "/images/small.webp", emoji: "🔹" },
    { text: "Fast", color: "description", image: "/images/fast.webp", emoji: "⚡" },
    { text: "Slow", color: "description", image: "/images/slow.webp", emoji: "🐢" },
    { text: "Soft", color: "description", image: "/images/soft.webp", emoji: "🪶" },
    { text: "Loud", color: "description", image: "/images/loud.webp", emoji: "📢" },
];

export default words;
