---
title: "Tails — Telegram-бот"
description: "Команды Telegram-бота Tails: ИИ, игры, мемы, экономика и модерация."
noStyle: true
components:
  meta: true
  favicon: true
  theme: true
---

<div class="bk-landing">
<div class="bk-wrap">
<header class="bk-nav">
<a class="bk-brand" href="/">
<img src="/assets/images/logo.svg" alt="Tails" width="26" height="26">
<span>Tails</span>
</a>
<nav class="bk-nav-links">
<a href="/commands/start/">Команды</a>
<a href="https://t.me/bucketupdatez" target="_blank" rel="noopener">Канал</a>
<a href="https://t.me/airambleybot" target="_blank" rel="noopener">Telegram</a>
</nav>
</header>
<main>
<section class="bk-hero">
<div>
<div class="bk-badge">Telegram-бот · @airambleybot</div>
<h1>Tails — бот для <span>вашего чата</span></h1>
<p class="bk-lead">ИИ-команды, игры, мемы, экономика и удобная модерация. Все команды вызываются естественным обращением — например, <strong>тейлз погода Москва</strong>.</p>
<div class="bk-actions">
<a class="bk-btn bk-btn-primary" href="https://t.me/airambleybot" target="_blank" rel="noopener">Открыть в Telegram</a>
<a class="bk-btn bk-btn-ghost" href="/commands/start/">Смотреть команды →</a>
</div>
</div>
<aside class="bk-chat" aria-label="Пример диалога с ботом">
<div class="bk-chat-head">
<img class="bk-chat-avatar" src="https://unavatar.io/telegram/airambleybot" alt="Tails" width="32" height="32" loading="lazy" onerror="this.onerror=null;this.src='/assets/images/logo.svg';">
<div><strong>Tails</strong><small>бот · в сети</small></div>
</div>
<div class="bk-chat-body">
<div class="bk-msg bk-msg-out">тейлз погода Москва</div>
<div class="bk-msg bk-msg-in">Погода в Москве: используйте раздел <code>Медиа</code> для деталей.</div>
<div class="bk-msg bk-msg-out">тейлз гпт, объясни квантовую физику</div>
<div class="bk-msg bk-msg-in">Коротко: на уровне частиц природа ведёт себя вероятностно…</div>
<div class="bk-msg bk-msg-out">!пред</div>
<div class="bk-msg bk-msg-in">Предупреждение выдано администратором чата.</div>
</div>
</aside>
</section>
<section class="bk-section">
<h2>Как вызывать команды</h2>
<p class="bk-section-sub">Регистр не важен, запятую после обращения (и после <code>гпт</code>) можно ставить или опускать.</p>
<div class="bk-syntax">&lt;слово-обращение&gt; &lt;команда&gt; [аргументы]</div>
<div class="bk-chips">
<span class="bk-chip">тейлз</span>
<span class="bk-chip">тей</span>
<span class="bk-chip">туй</span>
<span class="bk-chip">тэй</span>
<span class="bk-chip">тэйлз</span>
<span class="bk-chip">лис</span>
<span class="bk-chip">лисик</span>
<span class="bk-chip">лисьяжопа</span>
<span class="bk-chip">хвостики</span>
<span class="bk-chip">хвостатый</span>
<span class="bk-chip">tails</span>
<span class="bk-chip">@airambleybot</span>
</div>
<div class="bk-note">Без слова-обращения работают: <code>/start</code>, <code>!пред</code>, <code>!снятьпред</code>, <code>!крутить</code>, <code>@all</code>, РП-команды, брак, кастомные команды, ответы на сообщения бота и угадывание слов Wordle.</div>
</section>
<section class="bk-section">
<h2>Разделы документации</h2>
<p class="bk-section-sub">Нажмите на категорию, чтобы открыть полный список команд и примеров.</p>
<div class="bk-grid">
<a class="bk-card" href="/commands/start/"><strong>/start</strong><span>Команда /start и /старт — быстрый запуск бота.</span></a>
<a class="bk-card" href="/commands/admin/"><strong>Администрирование</strong><span>Предупреждения, настройки, приветствие, тег всех.</span></a>
<a class="bk-card" href="/commands/ai/"><strong>ИИ-команды</strong><span>GPT, генерация изображений, расшифровка голоса, диалог.</span></a>
<a class="bk-card" href="/commands/fun/"><strong>Развлечения и утилиты</strong><span>Шутки, пинг, статистика, случайные ответы.</span></a>
<a class="bk-card" href="/commands/games/"><strong>Игры</strong><span>Wordle, слоты, ставки, питомцы, русская рулетка.</span></a>
<a class="bk-card" href="/commands/media/"><strong>Медиа</strong><span>Поиск музыки, озвучка, погода.</span></a>
<a class="bk-card" href="/commands/memes/"><strong>Мемы</strong><span>Демотиваторы, видеомемы, шакал, жмых, цитаты.</span></a>
<a class="bk-card" href="/commands/misc/"><strong>Экономика</strong><span>Токены и ферма.</span></a>
<a class="bk-card" href="/commands/social/"><strong>Социальные команды</strong><span>Профиль, ник, промокоды, конфетки, брак, РП, кастомные команды.</span></a>
</div>
</section>
<section class="bk-section">
<h2>Права доступа</h2>
<table class="bk-roles">
<thead>
<tr><th>Роль</th><th>Как определяется</th><th>Что доступно</th></tr>
</thead>
<tbody>
<tr><td><strong>Пользователь</strong></td><td>любой участник чата</td><td>обычные команды, игры, экономика</td></tr>
<tr><td><strong>Администратор чата</strong></td><td>админ Telegram-чата</td><td>!пред, !снятьпред, настройки, приветствие, @all, кастомные команды</td></tr>
<tr><td><strong>Подписчик канала</strong></td><td>подписка на @bucketupdatez</td><td>ферма</td></tr>
</tbody>
</table>
</section>
</main>
<footer class="bk-footer">
<span>Tails · tails.azrshdr.ch</span>
<span>Неофициальный проект, не связан с SEGA · <a href="https://t.me/airambleybot" target="_blank" rel="noopener">@airambleybot</a> · <a href="https://t.me/bucketupdatez" target="_blank" rel="noopener">@bucketupdatez</a></span>
</footer>
</div>
</div>
