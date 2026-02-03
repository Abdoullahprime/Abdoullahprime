import { Injectable } from "@nestjs/common";

@Injectable()
export class AuthService {
  signUp(email: string, password: string) {
    return { email, status: "created" };
  }

  signIn(email: string, password: string) {
    return { email, status: "signed_in" };
  }

  refresh() {
    return { status: "refreshed" };
  }

  signOut() {
    return { status: "signed_out" };
  }

  me() {
    return { status: "ok" };
  }
}
