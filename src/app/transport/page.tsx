// src/app/transport/page.tsx
'use client';
import {useCallback, useState} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  TransportAdvisorInput,
  getTransportAdviceAction,
  TransportAdvisorOutputSchema,
} from '@/app/actions';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {useTranslation} from 'react-i18next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

function AdviceDisplay({advice}: {advice: TransportAdvisorInput | null}) {
  const {t} = useTranslation();
  if (!advice) return null;

  const viableOptions = Object.entries(advice).filter(
    ([_, details]) => details.isViable
  );

  return (
    <Card className="flex-grow">
      <CardHeader>
        <CardTitle>{t('transport.advice.title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {viableOptions.map(([transportMode, details]) => (
          <div key={transportMode}>
            <h3 className="text-xl font-bold text-code-class mb-3 capitalize">
              {t(`transport.advice.modes.${transportMode}`)}
            </h3>
            <div className="space-y-4 text-sm">
              <p className="text-foreground/80 italic">{details.summary}</p>
              <div>
                <span className="font-semibold text-code-variable mr-2">
                  {t('transport.advice.details.providers')}:
                </span>
                <span className="text-foreground/80">
                  {details.providers.join(', ')}
                </span>
              </div>
              <div>
                <span className="font-semibold text-code-variable mr-2">
                  {t('transport.advice.details.travelTime')}:
                </span>
                <span className="text-foreground/80">
                  {details.travelTime}
                </span>
              </div>
              <div>
                <span className="font-semibold text-code-variable mr-2">
                  {t('transport.advice.details.estimatedPrice')}:
                </span>
                <span className="text-foreground/80">
                  {details.estimatedPrice}
                </span>
              </div>
              <div>
                <h4 className="font-semibold text-code-function mb-2 mt-3">
                  {t('transport.advice.details.bookingTips')}:
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                  {details.bookingTips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function TransportPage() {
  const {t, i18n} = useTranslation();
  const [advice, setAdvice] = useState<TransportAdvisorInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<TransportAdvisorInput>({
    resolver: zodResolver(TransportAdvisorOutputSchema),
    defaultValues: {
      from: '',
      to: '',
      travelStyle: 'backpacker',
      language: i18n.language,
    },
  });

  const onSubmit = useCallback(
    async (data: TransportAdvisorInput) => {
      setIsLoading(true);
      setAdvice(null);
      try {
        const result = await getTransportAdviceAction({
          ...data,
          language: i18n.language,
        });
        setAdvice(result);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    },
    [i18n.language]
  );

  return (
    <div className="flex flex-col md:flex-row gap-8 p-4 md:p-8">
      <Card className="md:w-1/2 lg:w-1/3">
        <CardHeader>
          <CardTitle
            dangerouslySetInnerHTML={{__html: t('transport.form.title')}}
          ></CardTitle>
          <CardDescription
            dangerouslySetInnerHTML={{__html: t('transport.form.description')}}
          ></CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="from"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('transport.form.from')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('transport.form.from_placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="to"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('transport.form.to')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('transport.form.to_placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="travelStyle"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('transport.form.travel_style')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t(
                              'transport.form.travel_style_placeholder'
                            )}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="solo">
                          {t('transport.form.travel_style_options.solo')}
                        </SelectItem>
                        <SelectItem value="couple">
                          {t('transport.form.travel_style_options.couple')}
                        </SelectItem>
                        <SelectItem value="family">
                          {t('transport.form.travel_style_options.family')}
                        </SelectItem>
                        <SelectItem value="backpacker">
                          {t(
                            'transport.form.travel_style_options.backpacker'
                          )}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading
                  ? t('transport.form.button_loading')
                  : t('transport.form.button_submit')}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">
              {t('transport.form.loading_text')}
            </p>
          </div>
        </div>
      )}
      {advice && <AdviceDisplay advice={advice} />}
    </div>
  );
}
