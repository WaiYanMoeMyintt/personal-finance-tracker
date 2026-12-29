import type { CategoryIconKey } from "@/lib/categories";
import type { IconTone } from "@/lib/mock-data";
import type { TransactionType } from "@/types/transaction";

export interface CategoryItem {
  id: string;
  name: string;
  type: TransactionType;
  icon: CategoryIconKey;
  tone: IconTone;
  isDefault: boolean;
}

export interface CategoryInput {
  name: string;
  type: TransactionType;
  icon: CategoryIconKey;
  tone: IconTone;
}
