import type { InjectionKey, Ref } from "vue";

export const userNameKey: InjectionKey<Readonly<Ref<string>>> = Symbol("userName");
export const setUserNameKey: InjectionKey<(name: string) => void> = Symbol("setUserName");
