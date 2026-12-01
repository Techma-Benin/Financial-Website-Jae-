export const portal = {
  badge: "Preview: for review only",
  login: {
    headline: "Welcome back.",
    intro:
      "Sign in to view your documents, upload files and pay invoices securely.",
    email: "Email",
    password: "Password",
    submit: "Sign in",
    forgot: "Forgot password?",
    image: "client-adviser",
  },
  dashboard: {
    headline: "Good morning, Alex.",
    review: {
      title: "Your next review",
      date: "Tuesday, 14 January",
      time: "10:00",
      button: "Add to calendar",
    },
    documents: {
      title: "Documents",
      items: [
        "2026 Financial Plan.pdf",
        "Q4 Portfolio Report.pdf",
        "Estate Checklist.pdf",
      ],
      button: "Download",
    },
    upload: {
      title: "Upload files",
      hint: "Drop statements or tax documents here",
      note: "Preview only",
    },
    invoice: {
      title: "Invoices",
      number: "INV-2026-012",
      description: "Planning fee",
      amount: "$1,200",
      due: "Due 15 Jan",
      stripe: "Pay with Stripe",
      paypal: "Pay with PayPal",
      tooltip: "Available after setup",
    },
    messages: {
      title: "Messages",
      body: "Your updated plan is ready for review.",
      sender: "Jae O",
      age: "2 days ago",
    },
    nav: ["Overview", "Documents", "Invoices", "Messages", "Settings"],
    signOut: "Sign out",
  },
};
