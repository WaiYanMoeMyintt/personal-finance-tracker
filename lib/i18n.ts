import type { AppLanguage } from "@/types/data-management";

export interface TranslationDictionary {
  appName: string;
  appTagline: string;
  greeting: string;
  nav: {
    menu: string;
    home: string;
    homeDesc: string;
    transactions: string;
    transactionsDesc: string;
    insights: string;
    insightsDesc: string;
    budget: string;
    budgetDesc: string;
    settings: string;
    settingsDesc: string;
    profile: string;
    profileDesc: string;
    addTransaction: string;
    bilingualReady: string;
    bilingualDesc: string;
  };
  header: {
    overviewTitle: string;
    overviewSubtitle: string;
    transactionsTitle: string;
    transactionsSubtitle: string;
    insightsTitle: string;
    insightsSubtitle: string;
    budgetTitle: string;
    budgetSubtitle: string;
    settingsTitle: string;
    settingsSubtitle: string;
    profileTitle: string;
    profileSubtitle: string;
  };
  common: {
    all: string;
    income: string;
    expense: string;
    expenses: string;
    save: string;
    saveChanges: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    seeAll: string;
    entry: string;
    entries: string;
    transaction: string;
    transactions: string;
    record: string;
    records: string;
    category: string;
    categories: string;
    today: string;
    yesterday: string;
    thisMonth: string;
    defaultBadge: string;
    customBadge: string;
    active: string;
  };
  overview: {
    totalBalance: string;
    remainingBalance: string;
    noRecordsYet: string;
    totalIncome: string;
    totalExpenses: string;
    incomeSummary: string;
    expenseSummary: string;
    allTimeTotal: string;
    monthlySummary: string;
    monthlyRemainingBalance: string;
    monthlyIncome: string;
    monthlyExpenses: string;
    incomeEntry: string;
    incomeEntries: string;
    expenseEntry: string;
    expenseEntries: string;
    monthlySpendingRatio: string;
    surplus: string;
    overSpent: string;
    balanced: string;
    deficit: string;
    quickActions: string;
    addIncome: string;
    addExpense: string;
    exploreInsights: string;
    viewAllTransactions: string;
    recentTransactions: string;
  };
  transactionsUi: {
    addTitle: string;
    editTitle: string;
    addSubtitle: string;
    editSubtitle: string;
    typeLabel: string;
    amountLabel: string;
    categoryLabel: string;
    dateLabel: string;
    noteLabel: string;
    optional: string;
    notePlaceholder: string;
    deleteTitle: string;
    deleteDesc: string;
    noTransactionsTitle: string;
    noTransactionsDesc: string;
    noFilteredTitle: string;
    noFilteredDesc: string;
    addIncomeCta: string;
    addExpenseCta: string;
  };
  insightsUi: {
    filterPeriod: string;
    thisMonth: string;
    last3Months: string;
    last6Months: string;
    thisYear: string;
    specificMonth: string;
    dateRange: string;
    selectMonth: string;
    fromDate: string;
    toDate: string;
    periodIncome: string;
    periodExpenses: string;
    remainingBalance: string;
    highestSpending: string;
    topCategory: string;
    ofSpend: string;
    noExpensesYet: string;
    incomeVsExpenses: string;
    monthlyComparisonSubtitle: string;
    spendingTrends: string;
    monthlyTrendsSubtitle: string;
    dailyTrendsSubtitle: string;
    monthly: string;
    daily: string;
    spendingByCategory: string;
    categoryBreakdownSubtitle: string;
    totalSpent: string;
    noPeriodDataTitle: string;
    noPeriodDataDesc: string;
    noChartData: string;
    noChartDataDesc: string;
    noExpenseChartData: string;
    noExpenseChartDataDesc: string;
    noCategoryData: string;
    noCategoryDataDesc: string;
  };
  settingsUi: {
    languageTitle: string;
    languageSubtitle: string;
    englishLabel: string;
    englishDesc: string;
    myanmarLabel: string;
    myanmarDesc: string;
    currencyTitle: string;
    currencySubtitle: string;
    defaultCurrency: string;
    currencyPreview: string;
    currencyNote: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    addCategory: string;
    editCategory: string;
    deleteCategory: string;
    categoryName: string;
    categoryNamePlaceholder: string;
    chooseIcon: string;
    chooseColor: string;
    inUseLabel: string;
    unusedLabel: string;
    deleteCategoryDesc: string;
    reassignWarningTitle: string;
    reassignLabel: string;
    reassignAndDelete: string;
    appPreferencesTitle: string;
    appPreferencesSubtitle: string;
    appVersion: string;
    dataStorageLocation: string;
    dataStorageValue: string;
    storageKeysLabel: string;
    openDataManagement: string;
    openDataManagementDesc: string;
  };
  dataUi: {
    sectionTitle: string;
    sectionSubtitle: string;
    storedRecords: string;
    lastBackup: string;
    noBackupYet: string;
    localSize: string;
    privacyWarningTitle: string;
    privacyWarningDesc: string;
    exportTitle: string;
    exportSubtitle: string;
    exportDesc: string;
    exportButton: string;
    importTitle: string;
    importSubtitle: string;
    importDesc: string;
    importButton: string;
    clearTitle: string;
    clearDesc: string;
    clearButton: string;
    confirmImportTitle: string;
    confirmImportDesc: string;
    confirmImportButton: string;
    confirmClearTitle: string;
    confirmClearDesc: string;
    confirmClearButton: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationDictionary> = {
  en: {
    appName: "FinFlow",
    appTagline: "Personal Finance",
    greeting: "Good Morning,",
    nav: {
      menu: "Menu",
      home: "Home",
      homeDesc: "Overview & summary",
      transactions: "Transactions",
      transactionsDesc: "Income & expenses",
      insights: "Insights",
      insightsDesc: "Charts & spending trends",
      budget: "Budget",
      budgetDesc: "Monthly spending limits",
      settings: "Settings",
      settingsDesc: "Language, currency & categories",
      profile: "Data & Backup",
      profileDesc: "Export, import & local storage",
      addTransaction: "Add Transaction",
      bilingualReady: "Bilingual Support",
      bilingualDesc: "Switch smoothly between English and Myanmar anytime.",
    },
    header: {
      overviewTitle: "Overview",
      overviewSubtitle: "Track balances, spending, and monthly summaries at a glance.",
      transactionsTitle: "Transactions",
      transactionsSubtitle: "Add, edit, filter, and manage your income and expense records.",
      insightsTitle: "Financial Insights",
      insightsSubtitle: "Compare income vs. expenses, spending trends, and category breakdowns.",
      budgetTitle: "Budget",
      budgetSubtitle: "Monthly spending limits and category progress preview.",
      settingsTitle: "Settings",
      settingsSubtitle: "Customize language, currency display, categories, and app preferences.",
      profileTitle: "Data Management",
      profileSubtitle: "Manage local backups, JSON export/import, and browser storage.",
    },
    common: {
      all: "All",
      income: "Income",
      expense: "Expense",
      expenses: "Expenses",
      save: "Save",
      saveChanges: "Save Changes",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      add: "Add",
      seeAll: "See All",
      entry: "entry",
      entries: "entries",
      transaction: "transaction",
      transactions: "transactions",
      record: "record",
      records: "records",
      category: "category",
      categories: "categories",
      today: "Today",
      yesterday: "Yesterday",
      thisMonth: "This Month",
      defaultBadge: "Default",
      customBadge: "Custom",
      active: "Active",
    },
    overview: {
      totalBalance: "Total Balance",
      remainingBalance: "Remaining balance",
      noRecordsYet: "No records yet",
      totalIncome: "Total Income",
      totalExpenses: "Total Expenses",
      incomeSummary: "Income Summary",
      expenseSummary: "Expense Summary",
      allTimeTotal: "All-time total",
      monthlySummary: "Monthly Summary",
      monthlyRemainingBalance: "Monthly Remaining Balance",
      monthlyIncome: "Monthly Income",
      monthlyExpenses: "Monthly Expenses",
      incomeEntry: "income entry",
      incomeEntries: "income entries",
      expenseEntry: "expense entry",
      expenseEntries: "expense entries",
      monthlySpendingRatio: "Monthly Spending vs. Income",
      surplus: "Surplus",
      overSpent: "Over Spent",
      balanced: "Balanced",
      deficit: "Deficit",
      quickActions: "Quick Actions",
      addIncome: "Add Income",
      addExpense: "Add Expense",
      exploreInsights: "Explore Financial Insights & Charts",
      viewAllTransactions: "View Full Transaction History",
      recentTransactions: "Recent Transactions",
    },
    transactionsUi: {
      addTitle: "Add Transaction",
      editTitle: "Edit Transaction",
      addSubtitle: "Record an income or expense entry. Saved locally in your browser.",
      editSubtitle: "Update the details below and save your changes.",
      typeLabel: "Transaction Type",
      amountLabel: "Amount (MMK)",
      categoryLabel: "Category",
      dateLabel: "Date",
      noteLabel: "Note",
      optional: "(Optional)",
      notePlaceholder: "e.g. Monthly salary, lunch with team, taxi fare...",
      deleteTitle: "Delete Transaction?",
      deleteDesc: "This will permanently remove the transaction from your local browser storage.",
      noTransactionsTitle: "No transactions yet",
      noTransactionsDesc: "Add your first income or expense to start tracking your balance. Records are saved locally in your browser.",
      noFilteredTitle: "No matching transactions",
      noFilteredDesc: "Add a new transaction or switch tabs to view other records.",
      addIncomeCta: "Add Income",
      addExpenseCta: "Add Expense",
    },
    insightsUi: {
      filterPeriod: "Filter Period",
      thisMonth: "This Month",
      last3Months: "Last 3 Months",
      last6Months: "Last 6 Months",
      thisYear: "This Year",
      specificMonth: "Specific Month",
      dateRange: "Date Range",
      selectMonth: "Select Month",
      fromDate: "From Date",
      toDate: "To Date",
      periodIncome: "Period Income",
      periodExpenses: "Period Expenses",
      remainingBalance: "Remaining Balance",
      highestSpending: "Highest Spending",
      topCategory: "Top Category",
      ofSpend: "of spend",
      noExpensesYet: "No expenses yet",
      incomeVsExpenses: "Income vs Expenses",
      monthlyComparisonSubtitle: "Monthly comparison in MMK",
      spendingTrends: "Monthly Spending Trends",
      monthlyTrendsSubtitle: "Monthly expenses over the selected period",
      dailyTrendsSubtitle: "Daily expenses within the selected month",
      monthly: "Monthly",
      daily: "Daily",
      spendingByCategory: "Spending by Category",
      categoryBreakdownSubtitle: "Expense distribution by category with MMK amounts and percentages",
      totalSpent: "Total Spent",
      noPeriodDataTitle: "No transactions in this period",
      noPeriodDataDesc: "Add income or expense entries—or choose another date period—to populate your charts and category breakdown.",
      noChartData: "No income or expense data for this period",
      noChartDataDesc: "Add transactions to compare your monthly income and expenses.",
      noExpenseChartData: "No expenses recorded in this period",
      noExpenseChartDataDesc: "Record expense transactions to visualize your spending trend line.",
      noCategoryData: "No category spending yet",
      noCategoryDataDesc: "Once you add expense transactions in the selected period, your category donut chart and percentages will appear here.",
    },
    settingsUi: {
      languageTitle: "Language Settings",
      languageSubtitle: "Switch the application interface between English and Myanmar",
      englishLabel: "English",
      englishDesc: "Default international interface",
      myanmarLabel: "မြန်မာ (Myanmar)",
      myanmarDesc: "Myanmar Unicode interface",
      currencyTitle: "Currency Settings",
      currencySubtitle: "Consistent Myanmar Kyat (MMK) formatting across all screens",
      defaultCurrency: "Myanmar Kyat (MMK)",
      currencyPreview: "Format Preview",
      currencyNote: "All balances, transactions, summaries, and charts use MMK formatting consistently.",
      categoriesTitle: "Category Management",
      categoriesSubtitle: "View, add, edit, or safely remove custom income and expense categories",
      addCategory: "Add Category",
      editCategory: "Edit Category",
      deleteCategory: "Delete Category",
      categoryName: "Category Name",
      categoryNamePlaceholder: "e.g. Side Project, Coffee, Utilities...",
      chooseIcon: "Icon",
      chooseColor: "Color",
      inUseLabel: "used by",
      unusedLabel: "Not used yet",
      deleteCategoryDesc: "Remove this custom category from your tracker.",
      reassignWarningTitle: "Category is currently in use",
      reassignLabel: "Reassign existing transactions to",
      reassignAndDelete: "Reassign & Delete",
      appPreferencesTitle: "Application Preferences & Info",
      appPreferencesSubtitle: "About FinFlow and where your financial data is stored",
      appVersion: "Version 1.0.0 · Next.js + LocalStorage",
      dataStorageLocation: "Data Storage Location",
      dataStorageValue: "Browser LocalStorage (Local Device Only)",
      storageKeysLabel: "LocalStorage Keys",
      openDataManagement: "Open Data Management & Backup",
      openDataManagementDesc: "Export JSON backups, restore previous backups, or clear local data.",
    },
    dataUi: {
      sectionTitle: "Data Management & Backup",
      sectionSubtitle: "Export JSON backups, restore saved records, or clear local browser storage",
      storedRecords: "Stored Records",
      lastBackup: "Last Backup",
      noBackupYet: "No backup yet",
      localSize: "Local Size",
      privacyWarningTitle: "Your data is stored privately in this browser's LocalStorage",
      privacyWarningDesc: "Nothing is uploaded to any server or cloud account. Clearing browser data, using private mode, or switching devices may permanently erase your financial records—export a JSON backup regularly to keep a safe copy.",
      exportTitle: "Export Backup",
      exportSubtitle: "Download as dated JSON file",
      exportDesc: "Saves all transactions, Income & Expense categories, and app settings into a portable backup file.",
      exportButton: "Export JSON Backup",
      importTitle: "Import Backup",
      importSubtitle: "Restore from a JSON file",
      importDesc: "Validates the backup structure and every record before asking for confirmation. Invalid files never overwrite existing data.",
      importButton: "Choose JSON File",
      clearTitle: "Clear Application Data",
      clearDesc: "Remove all stored transactions and reset backup metadata in this browser. Confirmation is required before deletion.",
      clearButton: "Clear All Data",
      confirmImportTitle: "Confirm Backup Import",
      confirmImportDesc: "Review the validated backup file before replacing your current browser records.",
      confirmImportButton: "Confirm Import",
      confirmClearTitle: "Clear All Application Data?",
      confirmClearDesc: "This permanently deletes all saved transactions and local backup settings from this browser.",
      confirmClearButton: "Clear All Data",
    },
  },
  my: {
    appName: "FinFlow",
    appTagline: "ကိုယ်ပိုင်ငွေကြေးစီမံခန့်ခွဲမှု",
    greeting: "မင်္ဂလာနံနက်ခင်းပါ၊",
    nav: {
      menu: "မီနူး",
      home: "ပင်မစာမျက်နှာ",
      homeDesc: "ခြုံငုံသုံးသပ်ချက်",
      transactions: "ငွေစာရင်းများ",
      transactionsDesc: "ဝင်ငွေနှင့် အသုံးစရိတ်များ",
      insights: "ငွေကြေးသုံးသပ်ချက်",
      insightsDesc: "ဂရပ်နှင့် အသုံးစရိတ်လမ်းကြောင်း",
      budget: "ဘတ်ဂျက်",
      budgetDesc: "လစဉ်အသုံးစရိတ်ကန့်သတ်ချက်",
      settings: "ဆက်တင်များ",
      settingsDesc: "ဘာသာစကား၊ ငွေကြေးနှင့် အမျိုးအစားများ",
      profile: "ဒေတာနှင့် အရန်သိမ်းဆည်းမှု",
      profileDesc: "ထုတ်ယူခြင်း၊ တင်သွင်းခြင်းနှင့် LocalStorage",
      addTransaction: "စာရင်းအသစ်ထည့်ရန်",
      bilingualReady: "ဘာသာစကား ၂ မျိုး",
      bilingualDesc: "အင်္ဂလိပ်နှင့် မြန်မာဘာသာကို အချိန်မရွေး ပြောင်းလဲနိုင်ပါသည်။",
    },
    header: {
      overviewTitle: "ခြုံငုံသုံးသပ်ချက်",
      overviewSubtitle: "လက်ကျန်ငွေ၊ ဝင်ငွေနှင့် လစဉ်အသုံးစရိတ်များကို တစ်နေရာတည်းတွင် ကြည့်ရှုပါ။",
      transactionsTitle: "ငွေစာရင်းများ",
      transactionsSubtitle: "ဝင်ငွေနှင့် အသုံးစရိတ်မှတ်တမ်းများကို ထည့်သွင်း၊ ပြင်ဆင်၊ စီမံပါ။",
      insightsTitle: "ငွေကြေးသုံးသပ်ချက်",
      insightsSubtitle: "ဝင်ငွေနှင့် အသုံးစရိတ်နှိုင်းယှဉ်ချက်၊ လမ်းကြောင်းနှင့် အမျိုးအစားခွဲခြမ်းစိတ်ဖြာမှု။",
      budgetTitle: "ဘတ်ဂျက်",
      budgetSubtitle: "လစဉ်ဘတ်ဂျက်နှင့် အမျိုးအစားအလိုက် သုံးစွဲမှုအခြေအနေ။",
      settingsTitle: "ဆက်တင်များ",
      settingsSubtitle: "ဘာသာစကား၊ ငွေကြေးဖော်ပြမှု၊ အမျိုးအစားများနှင့် အက်ပ်ဆက်တင်များကို ပြင်ဆင်ပါ။",
      profileTitle: "ဒေတာစီမံခန့်ခွဲမှု",
      profileSubtitle: "JSON အရန်ဖိုင်ထုတ်ယူခြင်း၊ ပြန်တင်ခြင်းနှင့် ဘရောက်ဆာသိုလှောင်မှု စီမံခန့်ခွဲမှု။",
    },
    common: {
      all: "အားလုံး",
      income: "ဝင်ငွေ",
      expense: "အသုံးစရိတ်",
      expenses: "အသုံးစရိတ်များ",
      save: "သိမ်းဆည်းရန်",
      saveChanges: "ပြောင်းလဲမှုသိမ်းရန်",
      cancel: "မလုပ်တော့ပါ",
      delete: "ဖျက်ရန်",
      edit: "ပြင်ဆင်ရန်",
      add: "ထည့်ရန်",
      seeAll: "အားလုံးကြည့်ရန်",
      entry: "ခု",
      entries: "ခု",
      transaction: "မှတ်တမ်း",
      transactions: "မှတ်တမ်းများ",
      record: "မှတ်တမ်း",
      records: "မှတ်တမ်းများ",
      category: "အမျိုးအစား",
      categories: "အမျိုးအစားများ",
      today: "ယနေ့",
      yesterday: "မနေ့က",
      thisMonth: "ယခုလ",
      defaultBadge: "မူလ",
      customBadge: "ကိုယ်ပိုင်",
      active: "အသုံးပြုနေသည်",
    },
    overview: {
      totalBalance: "စုစုပေါင်းလက်ကျန်ငွေ",
      remainingBalance: "လက်ကျန်ငွေ",
      noRecordsYet: "မှတ်တမ်းမရှိသေးပါ",
      totalIncome: "စုစုပေါင်းဝင်ငွေ",
      totalExpenses: "စုစုပေါင်းအသုံးစရိတ်",
      incomeSummary: "ဝင်ငွေအကျဉ်းချုပ်",
      expenseSummary: "အသုံးစရိတ်အကျဉ်းချုပ်",
      allTimeTotal: "စုစုပေါင်း",
      monthlySummary: "လစဉ်အကျဉ်းချုပ်",
      monthlyRemainingBalance: "ယခုလလက်ကျန်ငွေ",
      monthlyIncome: "ယခုလဝင်ငွေ",
      monthlyExpenses: "ယခုလအသုံးစရိတ်",
      incomeEntry: "ဝင်ငွေမှတ်တမ်း",
      incomeEntries: "ဝင်ငွေမှတ်တမ်းများ",
      expenseEntry: "အသုံးစရိတ်မှတ်တမ်း",
      expenseEntries: "အသုံးစရိတ်မှတ်တမ်းများ",
      monthlySpendingRatio: "ယခုလဝင်ငွေနှင့် အသုံးစရိတ်အချိုး",
      surplus: "ပိုလျှံငွေ",
      overSpent: "ပိုသုံးမိသည်",
      balanced: "ညီမျှသည်",
      deficit: "လိုငွေ",
      quickActions: "အမြန်လုပ်ဆောင်ချက်များ",
      addIncome: "ဝင်ငွေထည့်ရန်",
      addExpense: "အသုံးစရိတ်ထည့်ရန်",
      exploreInsights: "ငွေကြေးသုံးသပ်ချက်နှင့် ဂရပ်များကြည့်ရန်",
      viewAllTransactions: "ငွေစာရင်းမှတ်တမ်းအားလုံးကြည့်ရန်",
      recentTransactions: "လတ်တလောငွေစာရင်းများ",
    },
    transactionsUi: {
      addTitle: "ငွေစာရင်းအသစ်ထည့်ရန်",
      editTitle: "ငွေစာရင်းပြင်ဆင်ရန်",
      addSubtitle: "ဝင်ငွေ သို့မဟုတ် အသုံးစရိတ်မှတ်တမ်းထည့်ပါ။ ဘရောက်ဆာတွင် သိမ်းဆည်းမည်ဖြစ်သည်။",
      editSubtitle: "အချက်အလက်များကို ပြင်ဆင်ပြီး သိမ်းဆည်းပါ။",
      typeLabel: "အမျိုးအစား",
      amountLabel: "ပမာဏ (MMK)",
      categoryLabel: "ကဏ္ဍ",
      dateLabel: "ရက်စွဲ",
      noteLabel: "မှတ်ချက်",
      optional: "(ထည့်လိုကထည့်ပါ)",
      notePlaceholder: "ဥပမာ - လစာ၊ နေ့လယ်စာ၊ ကားခ...",
      deleteTitle: "ငွေစာရင်းဖျက်မည်လား?",
      deleteDesc: "ဤမှတ်တမ်းကို ဘရောက်ဆာသိုလှောင်မှုမှ အပြီးတိုင်ဖျက်ပစ်မည်ဖြစ်သည်။",
      noTransactionsTitle: "ငွေစာရင်းမရှိသေးပါ",
      noTransactionsDesc: "သင့်လက်ကျန်ငွေကို စတင်မှတ်တမ်းတင်ရန် ပထမဆုံးဝင်ငွေ သို့မဟုတ် အသုံးစရိတ်ကို ထည့်သွင်းပါ။",
      noFilteredTitle: "ကိုက်ညီသောမှတ်တမ်းမရှိပါ",
      noFilteredDesc: "စာရင်းအသစ်ထည့်သွင်းပါ သို့မဟုတ် အခြားတက်ဘ်သို့ပြောင်းကြည့်ပါ။",
      addIncomeCta: "ဝင်ငွေထည့်ရန်",
      addExpenseCta: "အသုံးစရိတ်ထည့်ရန်",
    },
    insightsUi: {
      filterPeriod: "ကာလရွေးချယ်ရန်",
      thisMonth: "ယခုလ",
      last3Months: "နောက်ဆုံး ၃ လ",
      last6Months: "နောက်ဆုံး ၆ လ",
      thisYear: "ယခုနှစ်",
      specificMonth: "လရွေးရန်",
      dateRange: "ရက်စွဲအပိုင်းအခြား",
      selectMonth: "လရွေးချယ်ပါ",
      fromDate: "စတင်ရက်",
      toDate: "ပြီးဆုံးရက်",
      periodIncome: "ကာလအတွင်းဝင်ငွေ",
      periodExpenses: "ကာလအတွင်းအသုံးစရိတ်",
      remainingBalance: "လက်ကျန်ငွေ",
      highestSpending: "အများဆုံးသုံးစွဲမှု",
      topCategory: "ထိပ်ဆုံးကဏ္ဍ",
      ofSpend: "သုံးစွဲမှု",
      noExpensesYet: "အသုံးစရိတ်မရှိသေးပါ",
      incomeVsExpenses: "ဝင်ငွေနှင့် အသုံးစရိတ်နှိုင်းယှဉ်ချက်",
      monthlyComparisonSubtitle: "လစဉ်နှိုင်းယှဉ်ချက် (MMK)",
      spendingTrends: "လစဉ်အသုံးစရိတ်လမ်းကြောင်း",
      monthlyTrendsSubtitle: "ရွေးချယ်ထားသောကာလအတွင်း လစဉ်အသုံးစရိတ်များ",
      dailyTrendsSubtitle: "ရွေးချယ်ထားသောလအတွင်း နေ့စဉ်အသုံးစရိတ်များ",
      monthly: "လစဉ်",
      daily: "နေ့စဉ်",
      spendingByCategory: "ကဏ္ဍအလိုက်အသုံးစရိတ်",
      categoryBreakdownSubtitle: "ကဏ္ဍတစ်ခုချင်းစီ၏ MMK ပမာဏနှင့် ရာခိုင်နှုန်းခွဲခြမ်းစိတ်ဖြာမှု",
      totalSpent: "စုစုပေါင်းသုံးစွဲငွေ",
      noPeriodDataTitle: "ရွေးချယ်ထားသောကာလတွင် မှတ်တမ်းမရှိပါ",
      noPeriodDataDesc: "ဂရပ်များနှင့် သုံးသပ်ချက်များကြည့်ရှုရန် ဝင်ငွေ သို့မဟုတ် အသုံးစရိတ်ထည့်သွင်းပါ သို့မဟုတ် အခြားကာလရွေးချယ်ပါ။",
      noChartData: "ဤကာလအတွက် ဝင်ငွေနှင့် အသုံးစရိတ်ဒေတာမရှိပါ",
      noChartDataDesc: "လစဉ်နှိုင်းယှဉ်ချက်ကြည့်ရန် ငွေစာရင်းများထည့်သွင်းပါ။",
      noExpenseChartData: "ဤကာလအတွက် အသုံးစရိတ်မှတ်တမ်းမရှိပါ",
      noExpenseChartDataDesc: "အသုံးစရိတ်လမ်းကြောင်းကြည့်ရန် အသုံးစရိတ်များထည့်သွင်းပါ။",
      noCategoryData: "ကဏ္ဍအလိုက်အသုံးစရိတ်မရှိသေးပါ",
      noCategoryDataDesc: "ရွေးချယ်ထားသောကာလအတွင်း အသုံးစရိတ်ထည့်သွင်းပြီးပါက ဤနေရာတွင် ဂရပ်ပေါ်လာပါမည်။",
    },
    settingsUi: {
      languageTitle: "ဘာသာစကားဆက်တင်",
      languageSubtitle: "အက်ပ်တစ်ခုလုံးကို အင်္ဂလိပ်နှင့် မြန်မာဘာသာအကြား ပြောင်းလဲပါ",
      englishLabel: "English",
      englishDesc: "အင်္ဂလိပ်ဘာသာစကား",
      myanmarLabel: "မြန်မာ (Myanmar)",
      myanmarDesc: "မြန်မာယူနီကုဒ် ဘာသာစကား",
      currencyTitle: "ငွေကြေးဆက်တင်",
      currencySubtitle: "စာမျက်နှာအားလုံးတွင် မြန်မာကျပ် (MMK) ဖြင့် တစ်ပြေးညီဖော်ပြမှု",
      defaultCurrency: "မြန်မာကျပ် (MMK)",
      currencyPreview: "ဖော်ပြမှုနမူနာ",
      currencyNote: "လက်ကျန်ငွေ၊ ငွေစာရင်း၊ အကျဉ်းချုပ်နှင့် ဂရပ်အားလုံးတွင် MMK ဖော်ပြမှုကို တစ်ပြေးညီအသုံးပြုထားပါသည်။",
      categoriesTitle: "ကဏ္ဍများစီမံခန့်ခွဲမှု",
      categoriesSubtitle: "ဝင်ငွေနှင့် အသုံးစရိတ်ကဏ္ဍများကို ကြည့်ရှုခြင်း၊ အသစ်ထည့်ခြင်း၊ ပြင်ဆင်ခြင်းနှင့် ဖျက်ခြင်း",
      addCategory: "ကဏ္ဍအသစ်ထည့်ရန်",
      editCategory: "ကဏ္ဍပြင်ဆင်ရန်",
      deleteCategory: "ကဏ္ဍဖျက်ရန်",
      categoryName: "ကဏ္ဍအမည်",
      categoryNamePlaceholder: "ဥပမာ - ကော်ဖီ၊ အပိုဝင်ငွေ၊ မီတာခ...",
      chooseIcon: "အိုင်ကွန်",
      chooseColor: "အရောင်",
      inUseLabel: "အသုံးပြုထားသည် -",
      unusedLabel: "အသုံးမပြုရသေးပါ",
      deleteCategoryDesc: "ဤကိုယ်ပိုင်ကဏ္ဍကို ဖျက်ပစ်မည်ဖြစ်သည်။",
      reassignWarningTitle: "ဤကဏ္ဍကို လက်ရှိအသုံးပြုထားပါသည်",
      reassignLabel: "ရှိပြီးသားမှတ်တမ်းများကို ပြောင်းရွှေ့မည့်ကဏ္ဍ",
      reassignAndDelete: "ပြောင်းရွှေ့ပြီး ဖျက်ရန်",
      appPreferencesTitle: "အက်ပ်အချက်အလက်နှင့် သိုလှောင်မှု",
      appPreferencesSubtitle: "FinFlow အကြောင်းနှင့် သင့်ငွေကြေးဒေတာသိမ်းဆည်းထားရာနေရာ",
      appVersion: "ဗားရှင်း 1.0.0 · Next.js + LocalStorage",
      dataStorageLocation: "ဒေတာသိမ်းဆည်းရာနေရာ",
      dataStorageValue: "ဘရောက်ဆာ LocalStorage (ဤစက်ထဲတွင်သာ)",
      storageKeysLabel: "LocalStorage ကီးများ",
      openDataManagement: "ဒေတာစီမံခန့်ခွဲမှုနှင့် အရန်သိမ်းဆည်းမှုသို့ သွားရန်",
      openDataManagementDesc: "JSON အရန်ဖိုင်ထုတ်ယူရန်၊ ပြန်တင်ရန် သို့မဟုတ် ဒေတာရှင်းလင်းရန်။",
    },
    dataUi: {
      sectionTitle: "ဒေတာစီမံခန့်ခွဲမှုနှင့် အရန်သိမ်းဆည်းမှု",
      sectionSubtitle: "JSON အရန်ဖိုင်ထုတ်ယူခြင်း၊ ပြန်တင်ခြင်း သို့မဟုတ် ဘရောက်ဆာဒေတာရှင်းလင်းခြင်း",
      storedRecords: "သိမ်းဆည်းထားသောမှတ်တမ်း",
      lastBackup: "နောက်ဆုံးအရန်သိမ်းချိန်",
      noBackupYet: "အရန်မသိမ်းရသေးပါ",
      localSize: "သိုလှောင်မှုပမာဏ",
      privacyWarningTitle: "သင့်ဒေတာများကို ဤဘရောက်ဆာ၏ LocalStorage ထဲတွင်သာ သိမ်းဆည်းထားပါသည်",
      privacyWarningDesc: "မည်သည့်ဆာဗာ သို့မဟုတ် Cloud ပေါ်သို့မျှ ပေးပို့ခြင်းမရှိပါ။ ဘရောက်ဆာဒေတာရှင်းလင်းခြင်း သို့မဟုတ် စက်ပြောင်းလဲအသုံးပြုခြင်းကြောင့် ဒေတာပျောက်ဆုံးနိုင်သဖြင့် JSON အရန်ဖိုင်ကို ပုံမှန်ထုတ်ယူသိမ်းဆည်းထားပါ။",
      exportTitle: "အရန်ဖိုင်ထုတ်ယူရန်",
      exportSubtitle: "ရက်စွဲပါ JSON ဖိုင်အဖြစ် ဒေါင်းလုဒ်ဆွဲပါ",
      exportDesc: "ငွေစာရင်းအားလုံး၊ ကဏ္ဍများနှင့် အက်ပ်ဆက်တင်များကို အရန်ဖိုင်အဖြစ် သိမ်းဆည်းပေးပါသည်။",
      exportButton: "JSON အရန်ဖိုင်ထုတ်ယူရန်",
      importTitle: "အရန်ဖိုင်ပြန်တင်ရန်",
      importSubtitle: "JSON ဖိုင်မှ ပြန်လည်ရယူပါ",
      importDesc: "အတည်ပြုချက်မတောင်းမီ ဖိုင်ဖွဲ့စည်းပုံနှင့် မှတ်တမ်းတိုင်းကို စစ်ဆေးပေးပါသည်။ မှားယွင်းသောဖိုင်များသည် ရှိပြီးသားဒေတာကို မဖျက်ဆီးပါ။",
      importButton: "JSON ဖိုင်ရွေးချယ်ရန်",
      clearTitle: "အက်ပ်ဒေတာအားလုံးရှင်းလင်းရန်",
      clearDesc: "ဤဘရောက်ဆာရှိ ငွေစာရင်းအားလုံးနှင့် အရန်သိမ်းမှတ်တမ်းများကို ဖျက်ပစ်ပါ။ မဖျက်မီ အတည်ပြုချက်တောင်းခံပါမည်။",
      clearButton: "ဒေတာအားလုံးရှင်းရန်",
      confirmImportTitle: "အရန်ဖိုင်တင်သွင်းမှု အတည်ပြုရန်",
      confirmImportDesc: "ရှိပြီးသားဘရောက်ဆာမှတ်တမ်းများကို အစားမထိုးမီ စစ်ဆေးပြီးသောအရန်ဖိုင်ကို ပြန်ကြည့်ပါ။",
      confirmImportButton: "တင်သွင်းမှုအတည်ပြုရန်",
      confirmClearTitle: "အက်ပ်ဒေတာအားလုံးဖျက်မည်လား?",
      confirmClearDesc: "သိမ်းဆည်းထားသောငွေစာရင်းများနှင့် အရန်သိမ်းဆက်တင်အားလုံးကို ဤဘရောက်ဆာမှ အပြီးတိုင်ဖျက်ပစ်မည်ဖြစ်သည်။",
      confirmClearButton: "ဒေတာအားလုံးဖျက်ရန်",
    },
  },
};

const MYANMAR_DEFAULT_CATEGORY_LABELS: Record<string, string> = {
  Salary: "လစာ",
  Freelance: "အလွတ်တန်းဝင်ငွေ",
  Business: "စီးပွားရေး",
  Gift: "လက်ဆောင်",
  Other: "အခြား",
  Food: "အစားအသောက်",
  Transport: "သယ်ယူပို့ဆောင်ရေး",
  Rent: "အိမ်ငှားခ",
  Shopping: "ဈေးဝယ်ခြင်း",
  Health: "ကျန်းမာရေး",
  Education: "ပညာရေး",
  "Phone Bill": "ဖုန်းဘေလ်",
};

export function translateCategoryName(
  name: string,
  language: AppLanguage
): string {
  if (language === "my") {
    return MYANMAR_DEFAULT_CATEGORY_LABELS[name] ?? name;
  }
  return name;
}
