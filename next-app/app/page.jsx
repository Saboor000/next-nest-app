"use client";
import Link from "next/link";
import AuthLayout from "./auth/layout";
import Signin from "./auth/signin/page";
import Signup from "./auth/signup/page";

export default function Home() {
  return (
    <div>
      <nav className="bg-purple-950 flex w-[100vw] justify-between items-center text-white">
        <h1 className=" mx-8 text-2xl py-3">
          <Link href={"/"}>Homepage</Link>
        </h1>
        <ul className="flex justify-end space-x-8 mx-8 text-2xl py-3">
          <li>
            <Link href={"/auth/signin"}>Sign in</Link>
          </li>
          <li>
            <Link href={"/auth/signup"}>Sign up</Link>
          </li>
        </ul>
      </nav>
      <section className=" h-[92.7vh] flex flex-col justify-center items-center gap-12 bg-amber-200">
        <p className=" w-[700px] text-center">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Assumenda
          deleniti veniam, ea similique perspiciatis cumque facere, quasi
          commodi temporibus, culpa totam impedit voluptate ex necessitatibus
          ducimus? Voluptate repudiandae nostrum minus? Similique delectus neque
          mollitia eveniet eligendi provident suscipit hic rerum molestiae
          ullam, consectetur velit cum deleniti error aperiam quia et quo non,
          at, sunt sequi? Facilis cum rem unde, blanditiis, ipsa sunt molestiae
          corporis odio in praesentium ad officiis, labore quod harum eius eos
          perferendis impedit rerum a. Labore illum cupiditate cum culpa enim
          eveniet perspiciatis facilis similique, ut quia ab sapiente porro
          maxime quidem tenetur saepe, commodi, ratione iusto tempora possimus
          provident aut. Unde praesentium consequatur nihil rerum voluptatibus
          cupiditate, qui beatae, obcaecati repellendus voluptates assumenda
          neque vitae culpa.
        </p>{" "}
        <h1 className=" mx-8 text-2xl py-3 font-bold">Welcome to Homepage</h1>
      </section>
    </div>
  );
}
