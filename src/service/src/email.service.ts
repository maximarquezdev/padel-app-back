export interface EmailService {
  sendActivationEmail: (
    email: string,
    activationCode: string,
    userName?: string,
  ) => Promise<void>;

  sendRestartPasswordEmail: (email: string, userName?: string) => Promise<void>;
}
