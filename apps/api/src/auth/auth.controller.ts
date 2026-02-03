import { Body, Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "./auth.service.js";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("sign-up")
  signUp(@Body() body: { email: string; password: string }) {
    return this.authService.signUp(body.email, body.password);
  }

  @Post("sign-in")
  signIn(@Body() body: { email: string; password: string }) {
    return this.authService.signIn(body.email, body.password);
  }

  @Post("refresh")
  refresh() {
    return this.authService.refresh();
  }

  @Post("sign-out")
  signOut() {
    return this.authService.signOut();
  }

  @Get("me")
  me() {
    return this.authService.me();
  }
}
