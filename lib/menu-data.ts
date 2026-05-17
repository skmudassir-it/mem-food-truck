export interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description?: string
  price?: string
  variants?: { label: string; price: string }[]
  image?: string
}

export interface Combo {
  id: string
  name: string
  description: string
  items: string[]
  price: string
  savings: string
  vibe: string
  image: string
}

export const menuCategories: MenuCategory[] = [
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "lemonade",
        name: "Lemonade",
        description: "Freshly squeezed, ice-cold lemonade",
        image: "/images/lemonade.png",
        variants: [
          { label: "Med", price: "$1" },
          { label: "Large", price: "$2" },
        ],
      },
      {
        id: "coke",
        name: "Coke",
        description: "Classic ice-cold Coca-Cola",
        image: "/images/coke.png",
        variants: [
          { label: "Med", price: "$1" },
          { label: "Large", price: "$2" },
        ],
      },
      {
        id: "sprite",
        name: "Sprite",
        description: "Crisp lemon-lime refreshment",
        image: "/images/sprite.png",
        variants: [
          { label: "Med", price: "$1" },
          { label: "Large", price: "$2" },
        ],
      },
      {
        id: "drpepper",
        name: "Dr Pepper",
        description: "The unique 23-flavor blend",
        image: "/images/drpepper.png",
        variants: [
          { label: "Med", price: "$1" },
          { label: "Large", price: "$2" },
        ],
      },
    ],
  },
  {
    id: "fries",
    label: "Fries",
    items: [
      {
        id: "fries",
        name: "Fries",
        description: "Golden crispy fries, perfectly seasoned",
        image: "/images/fries.png",
        variants: [
          { label: "Small", price: "$3" },
          { label: "Large", price: "$5" },
        ],
      },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    items: [
      {
        id: "chicken-sandwich",
        name: "Chicken Sandwich",
        description: "Crispy fried chicken, soft bun, signature sauce",
        price: "$8",
        image: "/images/chicken-sandwich.png",
      },
      {
        id: "salad",
        name: "Salad",
        description: "Fresh greens with house dressing",
        price: "$8",
        image: "/images/salad.png",
      },
      {
        id: "wings",
        name: "6-Piece Chicken Wings",
        description: "Crispy wings tossed in house sauce",
        price: "$12",
        image: "/images/wings.png",
      },
      {
        id: "smoked-bbq",
        name: "Smoked Chicken BBQ",
        description: "Slow-smoked chicken, tangy Memphis BBQ sauce",
        price: "$14",
        image: "/images/smoked-bbq.png",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    items: [
      {
        id: "burgers",
        name: "Ground Chicken Burger",
        description: "Fresh ground chicken patty, toasted bun, signature toppings",
        image: "/images/burger-double.png",
        variants: [
          { label: "Single Patty", price: "$10" },
          { label: "Double Patty", price: "$14" },
        ],
      },
    ],
  },
  {
    id: "dumplings",
    label: "Dumplings",
    items: [
      {
        id: "dumplings",
        name: "Chicken Dumplings",
        description: "Hand-folded, 6 pieces steamed to perfection with dipping sauce",
        price: "$8",
        image: "/images/dumplings.png",
      },
    ],
  },
]

export const combos: Combo[] = [
  {
    id: "mem-classic",
    name: "Mem Classic Combo",
    description: "Our signature chicken sandwich paired with golden fries and an ice-cold drink. The perfect intro to Memphis street flavor.",
    items: ["Chicken Sandwich", "Small Fries", "Med Drink"],
    price: "$12",
    savings: "Save $2",
    vibe: "Best for first-timers",
    image: "/images/chicken-sandwich.png",
  },
  {
    id: "wing-night",
    name: "Wing Night Combo",
    description: "Six crispy wings tossed in house sauce, a mountain of large fries, and a large drink. Pure late-night energy.",
    items: ["6-Piece Wings", "Large Fries", "Large Drink"],
    price: "$19",
    savings: "Save $3",
    vibe: "Perfect for sharing",
    image: "/images/wings.png",
  },
  {
    id: "bbq-feast",
    name: "BBQ Feast Combo",
    description: "Slow-smoked Memphis BBQ chicken, fresh salad, and a large drink. A true Southern feast.",
    items: ["Smoked Chicken BBQ", "Salad", "Large Drink"],
    price: "$24",
    savings: "Save $3",
    vibe: "Best for BBQ lovers",
    image: "/images/smoked-bbq.png",
  },
  {
    id: "burger-lover",
    name: "Burger Lover Combo",
    description: "Our towering double patty chicken burger with large fries and a large drink. Built for serious appetites.",
    items: ["Double Patty Burger", "Large Fries", "Large Drink"],
    price: "$21",
    savings: "Save $3",
    vibe: "Late-night cravings",
    image: "/images/burger-double.png",
  },
  {
    id: "dumpling-snack",
    name: "Dumpling Snack Combo",
    description: "Six hand-folded chicken dumplings steamed to perfection with a medium drink. The perfect quick bite.",
    items: ["Chicken Dumplings (6 pcs)", "Med Drink"],
    price: "$10",
    savings: "Save $1",
    vibe: "Quick & satisfying",
    image: "/images/dumplings.png",
  },
]
