"use client";

import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function RSVP() {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  async function onSubmit(data: any) {
    const response = await fetch("/api/rsvp", {
      method: "POST",
      body: JSON.stringify(data),
    });

    if (response.ok) {
      toast.success("Thank you for confirming!");

      reset();
    } else {
      toast.error("Something went wrong.");
    }
  }

  return (
    <section
      id="rsvp"
      className="bg-[#080808] py-32"
    >
      <div className="mx-auto max-w-2xl">

        <h2 className="mb-12 text-center text-5xl font-bold">
          RSVP
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 glass rounded-3xl p-10"
        >
          <input
            placeholder="Full Name"
            {...register("name")}
            className="w-full rounded-xl bg-black/20 p-4"
          />

          <input
            placeholder="Email"
            {...register("email")}
            className="w-full rounded-xl bg-black/20 p-4"
          />

          <input
            placeholder="Phone"
            {...register("phone")}
            className="w-full rounded-xl bg-black/20 p-4"
          />

          <select
            {...register("attending")}
            className="w-full rounded-xl bg-black/20 p-4"
          >
            <option value="true">
              I Will Attend
            </option>

            <option value="false">
              Sorry, I Can't Attend
            </option>
          </select>

          <select
            {...register("guests")}
            className="w-full rounded-xl bg-black/20 p-4"
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
          </select>

          <textarea
            placeholder="Message"
            rows={5}
            {...register("message")}
            className="w-full rounded-xl bg-black/20 p-4"
          />

          <button className="w-full rounded-xl bg-amber-400 py-4 text-lg font-semibold text-black">
            Confirm Attendance
          </button>
        </form>

      </div>
    </section>
  );
}