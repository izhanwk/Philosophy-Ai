-- CreateTable
CREATE TABLE "users" (
    "idusers" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255),
    "google_id" VARCHAR(45),
    "createdAt" TIMESTAMP(0) NOT NULL,
    "name" VARCHAR(60),
    "stripe_customer_id" VARCHAR(255),
    "stripe_subscription_id" VARCHAR(255),
    "lemon_customer_id" VARCHAR(255),
    "lemon_subscription_id" VARCHAR(255),
    "subscription_status" VARCHAR(40),
    "subscription_price_id" VARCHAR(255),
    "subscription_current_period_end" TIMESTAMP(0),

    CONSTRAINT "users_pkey" PRIMARY KEY ("idusers")
);

-- CreateTable
CREATE TABLE "otps" (
    "id" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "otp" VARCHAR(6) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "password_purpose" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "otps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otphistory" (
    "id" SERIAL NOT NULL,
    "otp_id" INTEGER,
    "email" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "password_purpose" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "otphistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "otptries" (
    "id_otptries" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL,
    "password_purpose" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "otptries_pkey" PRIMARY KEY ("id_otptries")
);

-- CreateTable
CREATE TABLE "philosophers" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "image_url" VARCHAR(500) NOT NULL,
    "description" TEXT NOT NULL,
    "style_prompt" TEXT,

    CONSTRAINT "philosophers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chats" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "philosopher_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chatmessages" (
    "id" SERIAL NOT NULL,
    "chat_id" INTEGER NOT NULL,
    "role" VARCHAR(20) NOT NULL,
    "content" TEXT NOT NULL,
    "created_at" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chatmessages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "email_UNIQUE" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_customer_id_UNIQUE" ON "users"("stripe_customer_id");

-- CreateIndex
CREATE UNIQUE INDEX "stripe_subscription_id_UNIQUE" ON "users"("stripe_subscription_id");

-- CreateIndex
CREATE UNIQUE INDEX "lemon_customer_id_UNIQUE" ON "users"("lemon_customer_id");

-- CreateIndex
CREATE UNIQUE INDEX "lemon_subscription_id_UNIQUE" ON "users"("lemon_subscription_id");

-- CreateIndex
CREATE INDEX "fk_otp_history_id" ON "otphistory"("otp_id");

-- CreateIndex
CREATE UNIQUE INDEX "philosophers_name_key" ON "philosophers"("name");

-- CreateIndex
CREATE INDEX "chats_user_id_created_at_idx" ON "chats"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "chats_philosopher_id_idx" ON "chats"("philosopher_id");

-- CreateIndex
CREATE INDEX "chatmessages_chat_id_created_at_idx" ON "chatmessages"("chat_id", "created_at");

-- AddForeignKey
ALTER TABLE "otphistory" ADD CONSTRAINT "fk_otp_history" FOREIGN KEY ("otp_id") REFERENCES "otps"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chats" ADD CONSTRAINT "chats_philosopher_id_fkey" FOREIGN KEY ("philosopher_id") REFERENCES "philosophers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chats" ADD CONSTRAINT "chats_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("idusers") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chatmessages" ADD CONSTRAINT "chatmessages_chat_id_fkey" FOREIGN KEY ("chat_id") REFERENCES "chats"("id") ON DELETE CASCADE ON UPDATE CASCADE;
