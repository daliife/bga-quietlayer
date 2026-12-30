import { readSettings } from '@/settings/storage';

export default defineBackground(() => {
  void readSettings();
});
