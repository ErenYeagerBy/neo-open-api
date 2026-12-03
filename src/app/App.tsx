import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { DocumentationPage } from '../pages/documentation/DocumentationPage'
import { HomePage } from '../pages/home/HomePage'
import { LoginPage } from '../pages/login/LoginPage'
import { SignupPage } from '../pages/signup/SignupPage'
import { TitledPage } from '../pages/titled/TitledPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="signup" element={<SignupPage />} />
          <Route path="documentation/:slug" element={<DocumentationPage />} />
          <Route path="privacy" element={<TitledPage title="Политика конфиденциальности" />} />
          <Route path="password/new" element={<TitledPage title="Восстановление пароля" />} />
          <Route path="*" element={<TitledPage title="Страница не найдена" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
