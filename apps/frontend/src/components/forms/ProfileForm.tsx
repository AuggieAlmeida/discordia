"use client";

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = z.object({
  displayName: z.string().min(2, 'Informe um nome'),
  bio: z.string().max(160, 'Máximo de 160 caracteres').optional(),
  twitter: z.string().url('Informe uma URL válida').optional().or(z.literal('')),
  twitch: z.string().url('Informe uma URL válida').optional().or(z.literal(''))
});

type FormValues = z.infer<typeof schema>;

type ProfileFormProps = {
  defaultValues?: Partial<FormValues>;
  onSubmit?: (values: FormValues) => Promise<void> | void;
  isLoading?: boolean;
};

export function ProfileForm({ defaultValues, onSubmit, isLoading }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      displayName: defaultValues?.displayName ?? '',
      bio: defaultValues?.bio ?? '',
      twitch: defaultValues?.twitch ?? '',
      twitter: defaultValues?.twitter ?? ''
    }
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit((values) => onSubmit?.(values))}>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Nome
        </label>
        <Input placeholder="Gael Saek" {...register('displayName')} />
        {errors.displayName ? (
          <p className="text-xs text-red-400">{errors.displayName.message}</p>
        ) : null}
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Bio
        </label>
        <textarea
          className="min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] shadow-inner shadow-black/10 focus:border-[var(--primary)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
          placeholder="Conte um pouco sobre você"
          {...register('bio')}
        />
        {errors.bio ? <p className="text-xs text-red-400">{errors.bio.message}</p> : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
            Twitter
          </label>
          <Input placeholder="https://twitter.com/seuuser" {...register('twitter')} />
          {errors.twitter ? <p className="text-xs text-red-400">{errors.twitter.message}</p> : null}
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
            Twitch
          </label>
          <Input placeholder="https://twitch.tv/seuuser" {...register('twitch')} />
          {errors.twitch ? <p className="text-xs text-red-400">{errors.twitch.message}</p> : null}
        </div>
      </div>
      <Button disabled={isLoading} className="w-full md:w-auto" type="submit">
        {isLoading ? 'Salvando...' : 'Salvar alterações'}
      </Button>
    </form>
  );
}


