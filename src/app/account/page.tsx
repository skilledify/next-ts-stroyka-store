import type { Metadata } from "next";
import { AccountForm } from "@/components/Forms";

export const metadata: Metadata = { title: "Личный кабинет" };

export default function AccountPage() {
  return (
    <main className="main account-page">
      <div className="container">
        <section className="account-section st-block">
          <div className="small-container">
            <div className="account-section__inner">
              <h1 className="account-section__title hero-title page-title">Личный кабинет</h1>
              <AccountForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
