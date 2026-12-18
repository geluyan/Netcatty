import { localStorageAdapter } from "../persistence/localStorageAdapter";
import type { Host} from "../../domain/models";
import { resolveHashicorpVaultConfig } from "../../domain/hashicorpVault";
import {
  STORAGE_KEY_HASHICORP_VAULT_ADDRESS,
  STORAGE_KEY_HASHICORP_VAULT_OIDC_PATH,
} from "../config/storageKeys";
import {
  DEFAULT_HASHICORP_VAULT_OIDC_PATH,
  type HashicorpVaultGlobalSettings,
} from "../../domain/hashicorpVault";

export const readHashicorpVaultGlobalSettings = (): HashicorpVaultGlobalSettings => ({
  address: localStorageAdapter.readString(STORAGE_KEY_HASHICORP_VAULT_ADDRESS) ?? "",
  oidcPath:
    localStorageAdapter.readString(STORAGE_KEY_HASHICORP_VAULT_OIDC_PATH)
    || DEFAULT_HASHICORP_VAULT_OIDC_PATH,
});

export const writeHashicorpVaultGlobalSettings = (
  patch: Partial<HashicorpVaultGlobalSettings>,
): void => {
  if (patch.address !== undefined) {
    localStorageAdapter.writeString(STORAGE_KEY_HASHICORP_VAULT_ADDRESS, patch.address);
  }
  if (patch.oidcPath !== undefined) {
    localStorageAdapter.writeString(STORAGE_KEY_HASHICORP_VAULT_OIDC_PATH, patch.oidcPath);
  }
};

export const resolveHostHashicorpVaultConfig = (config: Host['hashicorpVault']) => {
  // If the host config is not enabled or the secret path is empty, return it as is.
  if (!config?.enabled || !config.secretPath?.trim()) return config;
  // Otherwise, resolve the host config with global settings retrieved from local storage.
  return resolveHashicorpVaultConfig(
    { ...config, secretPath: config.secretPath.trim() },
    readHashicorpVaultGlobalSettings(),
  );
};