<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { visitorPageContent } from "../content/visitorPage.js"

// Gestionează revenirea vizitatorului la pagina de alegere a rolului.
const router = useRouter()
// Reține meniul derulant deschis în prezent.
const openMenu = ref(null)
// Reține elementul de navigare selectat momentan.
const selectedNavigationId = ref("home")

// Selectează elementul de navigare activ și deschide sau închide meniul său derulant.
function selectNavigationItem(item) {
    selectedNavigationId.value = item.id

    if (!item.menuItems) {
        openMenu.value = null
        return
    }

    openMenu.value = openMenu.value === item.id ? null : item.id
}

// Trimite vizitatorul înapoi la pagina de alegere a rolului.
function returnToWelcome() {
    router.push("/")
}
</script>

<template>
    <!-- Pagina vizitatorului, inclusiv antet, conținut principal și informații comunitare. -->
    <section class="visitor-page" aria-labelledby="visitor-heading">
        <header class="site-header">
            <div class="brand">{{ visitorPageContent.churchName }}</div>

            <nav class="site-navigation" aria-label="Navigare principală">
                <div
                    v-for="item in visitorPageContent.navigation"
                    :key="item.id"
                    class="navigation-group"
                >
                    <button
                        type="button"
                        class="navigation-item"
                        :class="{
                            'navigation-item-trigger': item.menuItems,
                            'navigation-item-active': selectedNavigationId === item.id,
                        }"
                        :aria-expanded="item.menuItems ? openMenu === item.id : undefined"
                        :aria-controls="item.menuItems ? `menu-${item.id}` : undefined"
                        @click="selectNavigationItem(item)"
                    >
                        {{ item.label }}
                    </button>
                    <div
                        v-if="item.menuItems && openMenu === item.id"
                        :id="`menu-${item.id}`"
                        class="dropdown-menu"
                        role="group"
                        :aria-label="`${item.label} opțiuni`"
                    >
                        <button
                            v-for="menuItem in item.menuItems"
                            :key="menuItem"
                            type="button"
                            class="dropdown-item"
                        >
                            {{ menuItem }}
                        </button>
                    </div>
                </div>
            </nav>

            <div class="header-actions">
                <input
                    type="search"
                    :placeholder="visitorPageContent.searchPlaceholder"
                    aria-label="Caută"
                />
                <button type="button" class="visitor-button" @click="returnToWelcome">
                    {{ visitorPageContent.visitorButton }}
                </button>
            </div>
        </header>

        <div class="visitor-content">
            <h1 id="visitor-heading">
                {{ visitorPageContent.greeting }}<br />
                {{ visitorPageContent.churchName }}!
            </h1>
            <p class="subtitle">{{ visitorPageContent.subtitle }}</p>
            <button type="button" class="program-button">
                <span aria-hidden="true">📅</span>
                {{ visitorPageContent.programButton }}
            </button>
        </div>

        <section class="feature-list" aria-label="Informații despre comunitate">
            <article
                v-for="feature in visitorPageContent.features"
                :key="feature.title"
                class="feature-item"
            >
                <h2>
                    <span aria-hidden="true">{{ feature.icon }}</span>
                    {{ feature.title }}
                </h2>
                <p>{{ feature.description }}</p>
            </article>
        </section>
    </section>
</template>

<style scoped>
.visitor-page {
    display: flex;
    width: 100%;
    min-height: calc(100vh - 2rem);
    flex-direction: column;
    overflow: hidden;
    background: #f7f3ed;
    color: #173942;
    font-family: "Times New Roman", Times, serif;
    font-weight: 700;
}

.site-header {
    display: flex;
    min-height: 88px;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 18px clamp(24px, 6vw, 110px);
}

.brand {
    flex: 0 0 auto;
    font-size: clamp(22px, 2.4vw, 34px);
    white-space: nowrap;
}

.site-navigation {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(8px, 1.4vw, 22px);
}

.navigation-group {
    position: relative;
}

.navigation-item,
.visitor-button,
.program-button {
    border: 0;
    color: inherit;
    cursor: default;
    font: inherit;
}

.navigation-item {
    position: relative;
    padding: 8px 0;
    background: transparent;
    cursor: pointer;
    font-size: clamp(13px, 1.3vw, 17px);
    white-space: nowrap;
}

.navigation-item-trigger,
.visitor-button,
.program-button {
    cursor: pointer;
}

.navigation-item-active {
    color: #b17a2b;
}

.navigation-item-active::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 2px;
    background: #d3a35f;
    content: "";
}

.dropdown-menu {
    position: absolute;
    z-index: 5;
    top: calc(100% + 5px);
    left: 50%;
    display: grid;
    min-width: max-content;
    gap: 2px;
    padding: 8px;
    transform: translateX(-50%);
    border-radius: 8px;
    background: #a87942;
    box-shadow: 0 5px 14px rgb(23 57 66 / 18%);
    color: #fff;
}

.dropdown-item {
    padding: 5px 9px;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: inherit;
    cursor: default;
    font: inherit;
    font-size: 14px;
    text-align: left;
    white-space: nowrap;
}

.dropdown-item:hover {
    background: rgb(255 255 255 / 12%);
}

.header-actions {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: clamp(12px, 2vw, 28px);
}

.header-actions input {
    width: 88px;
    border: 0;
    outline-offset: 3px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 15px;
}

.header-actions input::placeholder {
    color: #898985;
    opacity: 1;
}

.visitor-button,
.program-button {
    border-radius: 9px;
    background: #d3a35f;
}

.visitor-button {
    padding: 12px 15px;
    font-size: 13px;
    white-space: nowrap;
}

.visitor-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 38px 20px 70px;
    text-align: center;
}

.visitor-content h1 {
    margin: 0;
    font-size: clamp(42px, 6vw, 76px);
    line-height: 1.08;
}

.subtitle {
    margin: 12px 0 0;
    font-size: clamp(22px, 2.7vw, 34px);
}

.program-button {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-top: 54px;
    padding: 10px 14px;
    font-size: clamp(19px, 2.2vw, 27px);
    transition:
        background-color 150ms ease,
        box-shadow 150ms ease,
        transform 150ms ease;
}

.program-button:hover {
    transform: translateY(-2px);
    background: #c08e4b;
    box-shadow: 0 4px 10px rgb(23 57 66 / 16%);
}

.program-button:active {
    transform: scale(0.98);
    background: #b17a2b;
}

.navigation-item:focus-visible,
.dropdown-item:focus-visible,
.visitor-button:focus-visible,
.program-button:focus-visible {
    outline: 3px solid #58828b;
    outline-offset: 3px;
}

.feature-list {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: 0 clamp(24px, 8vw, 145px) 20px;
}

.feature-item {
    position: relative;
    padding: 0 18px 6px;
    text-align: center;
}

.feature-item + .feature-item::before {
    position: absolute;
    top: 8px;
    bottom: 0;
    left: 0;
    width: 2px;
    background: #d3a35f;
    content: "";
}

.feature-item h2,
.feature-item p {
    margin: 0;
    font-size: clamp(16px, 1.8vw, 21px);
}

.feature-item p::before {
    margin-right: 7px;
    content: "•";
}

@media (max-width: 1000px) {
    .site-header {
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px 24px;
        padding: 18px 24px;
    }

    .site-navigation {
        order: 3;
        width: 100%;
        flex-wrap: wrap;
    }

    .visitor-content {
        padding-bottom: 48px;
    }
}

@media (max-width: 600px) {
    .visitor-page {
        min-height: calc(100vh - 2rem);
        overflow: auto;
    }

    .site-header {
        justify-content: space-between;
        padding: 18px;
    }

    .header-actions {
        flex: 1 1 100%;
        justify-content: space-between;
    }

    .header-actions input {
        flex: 1;
    }

    .site-navigation {
        gap: 6px 14px;
    }

    .visitor-content {
        padding: 40px 16px 48px;
    }

    .program-button {
        margin-top: 36px;
    }

    .feature-list {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        row-gap: 22px;
        padding: 0 12px 24px;
    }

    .feature-item {
        padding: 0 8px;
    }

    .feature-item:nth-child(odd)::before {
        display: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .program-button {
        transition: none;
    }
}
</style>
